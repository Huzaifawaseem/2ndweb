import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from 'react';
import { SiteContent, DEFAULT_SITE_CONTENT } from '../data/defaultContent.ts';

export interface BookingEntry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  service: string;
  therapist?: string;
  date: string;
  time?: string;
  message?: string;
  status?: string;
  createdAt: string;
}

interface ContentContextType {
  content: SiteContent;
  isContentLoading: boolean;
  isAdmin: boolean;
  hasActivePasscode: boolean;
  lastSyncError: string | null;
  clearSyncError: () => void;
  login: (password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateContent: (newContent: SiteContent, passcodeOverride?: string) => Promise<boolean>;
  uploadImage: (fileData: string, fileName: string) => Promise<string | null>;
  resetToDefault: (passcodeOverride?: string) => Promise<boolean>;
  saveBooking: (booking: BookingEntry) => void;
  refreshBookings: () => Promise<BookingEntry[]>;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

const CONTENT_STORAGE_KEY = 'royal_site_content_static_v1';
const AUTH_STORAGE_KEY = 'royal_admin_auth';
const BOOKINGS_STORAGE_KEY = 'royal_bookings';
const ADMIN_PASS_SHA256 = 'b385d9ecee39fe284b0eeac3bd18a6003961054e016b96dd9642e1c3edce66e8';

export function isPendingMediaUrl(url?: string): boolean {
  return !url || url.startsWith('fsmedia:');
}

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function loadInitialContent(): SiteContent {
  if (typeof window === 'undefined') return DEFAULT_SITE_CONTENT;
  try {
    const saved = window.localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!saved) return DEFAULT_SITE_CONTENT;
    const parsed = JSON.parse(saved);
    if (parsed && parsed.contact && Array.isArray(parsed.services) && Array.isArray(parsed.therapists)) {
      return parsed as SiteContent;
    }
  } catch {
    // Ignore malformed local overrides
  }
  return DEFAULT_SITE_CONTENT;
}

function loadInitialBookings(): BookingEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const saved = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(() => loadInitialContent());
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return Boolean(window.sessionStorage.getItem(AUTH_STORAGE_KEY));
    } catch {
      return false;
    }
  });
  const [lastSyncError, setLastSyncError] = useState<string | null>(null);

  const clearSyncError = useCallback(() => setLastSyncError(null), []);

  const login = useCallback(async (password: string): Promise<{ success: boolean; error?: string }> => {
    const trimmed = password.trim();
    if (!trimmed) {
      return { success: false, error: 'Please enter the admin password.' };
    }
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: trimmed }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.success) {
          setIsAdmin(true);
          window.sessionStorage.setItem(AUTH_STORAGE_KEY, data.token || 'authenticated');
          return { success: true };
        }
      }
      if (res.status === 401) {
        return { success: false, error: 'Incorrect admin password.' };
      }
    } catch {
      // Fall back to client-side hash check if API is unreachable
    }

    try {
      const hash = await sha256Hex(trimmed);
      if (hash === ADMIN_PASS_SHA256) {
        setIsAdmin(true);
        window.sessionStorage.setItem(AUTH_STORAGE_KEY, 'local-admin');
        return { success: true };
      }
      return { success: false, error: 'Incorrect admin password.' };
    } catch {
      return { success: false, error: 'Unable to verify password in this browser.' };
    }
  }, []);

  const logout = useCallback(() => {
    setIsAdmin(false);
    try {
      window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const updateContent = useCallback(async (newContent: SiteContent): Promise<boolean> => {
    setContent(newContent);
    setLastSyncError(null);
    try {
      window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(newContent));
    } catch {
      setLastSyncError('Browser storage is full. Large images may not persist across reloads.');
    }
    return true;
  }, []);

  const uploadImage = useCallback(async (fileData: string, fileName: string): Promise<string | null> => {
    if (!fileData) return null;
    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileData, fileName }),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.url === 'string') return data.url;
      }
    } catch {
      // Fall back to direct data URI
    }
    return fileData;
  }, []);

  const resetToDefault = useCallback(async (): Promise<boolean> => {
    setContent(DEFAULT_SITE_CONTENT);
    setLastSyncError(null);
    try {
      window.localStorage.removeItem(CONTENT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    return true;
  }, []);

  const saveBooking = useCallback((booking: BookingEntry) => {
    try {
      const existing = loadInitialBookings();
      const updated = [booking, ...existing.filter((b) => b.id !== booking.id)].slice(0, 100);
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const refreshBookings = useCallback(async (): Promise<BookingEntry[]> => {
    const localBookings = loadInitialBookings();
    try {
      const res = await fetch('/api/admin/bookings');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.bookings)) {
          const map = new Map<string, BookingEntry>();
          for (const b of data.bookings as BookingEntry[]) {
            if (b?.id) map.set(b.id, b);
          }
          for (const b of localBookings) {
            if (b?.id && !map.has(b.id)) map.set(b.id, b);
          }
          return Array.from(map.values());
        }
      }
    } catch {
      // Return local bookings only
    }
    return localBookings;
  }, []);

  const value = useMemo<ContentContextType>(
    () => ({
      content,
      isContentLoading: false,
      isAdmin,
      hasActivePasscode: isAdmin,
      lastSyncError,
      clearSyncError,
      login,
      logout,
      updateContent,
      uploadImage,
      resetToDefault,
      saveBooking,
      refreshBookings,
    }),
    [
      content,
      isAdmin,
      lastSyncError,
      clearSyncError,
      login,
      logout,
      updateContent,
      uploadImage,
      resetToDefault,
      saveBooking,
      refreshBookings,
    ]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};

export const useContent = () => {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return ctx;
};
