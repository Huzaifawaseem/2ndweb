import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useContent, isPendingMediaUrl } from '../context/ContentContext.tsx';
import { ArrowRight } from 'lucide-react';
import { SPA_EASE } from './MotionPrimitives.tsx';
import { buildGeneralBookingWhatsAppUrl } from '../utils/whatsapp.ts';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
  onSelectTherapist?: (therapistId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onExploreServices,
  onSelectTherapist,
}) => {
  const { content, isContentLoading } = useContent();
  const { hero, therapists, contact } = content;
  const availableTherapists = therapists.filter((t) => t.available !== false);
  const [loadedAvatarSrcs, setLoadedAvatarSrcs] = useState<Record<string, boolean>>({});

  return (
    <section className="relative min-h-[94vh] flex flex-col justify-between bg-[#494848] text-white pt-28 pb-10 overflow-hidden">
      {/* Ambient Botanical Backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={hero.backgroundImage || '/images/hero_spa_back.webp'}
          alt="Royal Arena Massage Center Karachi relaxing spa interior"
          fetchPriority="high"
          decoding="sync"
          initial={{ scale: 1.07, opacity: 0.34 }}
          animate={{ scale: [1.04, 1.1], opacity: 0.46 }}
          transition={{
            opacity: { duration: 1.0, ease: SPA_EASE },
            scale: { duration: 22, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
          }}
          className="w-full h-full object-cover object-center filter contrast-105 will-change-transform"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2e2d2d]/85 via-[#494848]/58 to-[#343333]" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 68% 50% at 50% 38%, rgba(255, 152, 8, 0.16), rgba(169, 133, 133, 0.08) 45%, transparent 74%)',
          }}
        />
      </div>

      {/* Centerpiece Editorial Composition */}
      <div className="flex-1 flex items-center justify-center relative z-10 py-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.06,
              },
            },
          }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center"
        >
          {/* Editorial Eyebrow */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: SPA_EASE } },
            }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-[1px] w-8 bg-[#ff9808]/60 hidden sm:inline-block" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.28em] text-[#eccea8] font-medium">
              {hero.kicker}
            </span>
            <span className="h-[1px] w-8 bg-[#ff9808]/60 hidden sm:inline-block" aria-hidden="true" />
          </motion.div>

          {/* Editorial Display Headline */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: SPA_EASE } },
            }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-display font-normal tracking-tight text-[#faf4ec] mb-6 max-w-3xl leading-[1.08] text-balance"
          >
            {hero.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: SPA_EASE } },
            }}
            className="text-base sm:text-lg text-white/80 max-w-2xl font-light leading-relaxed mb-9"
          >
            {hero.subtitle}
          </motion.p>

          {/* Primary Action & Secondary Action */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.58, ease: SPA_EASE } },
            }}
            className="flex flex-col sm:flex-row items-center gap-3.5 mb-11 w-full sm:w-auto"
          >
            <motion.a
              href={buildGeneralBookingWhatsAppUrl(contact)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#2f2e2e] bg-[#ff9808] hover:bg-[#ffa726] rounded-full shadow-[0_14px_34px_rgba(255,152,8,0.28)] transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>{hero.ctaText || 'Book Your Massage'}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>

            <motion.button
              onClick={onExploreServices}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="w-full sm:w-auto px-7 py-3.5 text-xs sm:text-sm font-medium tracking-wide text-white/90 hover:text-white bg-white/10 backdrop-blur-md hover:bg-white/15 border border-white/20 rounded-xl transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              {hero.secondaryCtaText || 'Explore Treatments'}
            </motion.button>
          </motion.div>

          {/* Available Therapists Rounded-Square Showcase */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: SPA_EASE } },
            }}
            className="flex flex-col items-center gap-3.5 w-full"
          >
            {(isContentLoading || availableTherapists.length > 0) && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-[380px] sm:max-w-2xl mx-auto py-2">
              {isContentLoading ? (
                [0, 1, 2, 3, 4, 5, 6, 7].map((slot) => (
                  <span
                    key={slot}
                    aria-hidden="true"
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border-2 border-[#eccea8]/35 bg-white/10 animate-pulse"
                  />
                ))
              ) : (
                availableTherapists.map((t, index) => {
                  const totalCount = availableTherapists.length;
                  const waveDelay = index * 0.28;
                  const floatDuration = 2.6;
                  const waveRepeatDelay = Math.max(totalCount * 0.16, 1.4);
                  const tiltDir = index % 2 === 0 ? 4 : -4;
                  const hdSrc = !isPendingMediaUrl(t.photo) ? t.photo : '';
                  const thumbSrc = t.photoThumb || '';
                  const isHdLoaded = Boolean(hdSrc && loadedAvatarSrcs[hdSrc]);
                  const showShimmer = !thumbSrc && !isHdLoaded;

                  return (
                    <motion.button
                      key={t.id}
                      type="button"
                      onClick={() => onSelectTherapist?.(t.id)}
                      title={`View ${t.name}`}
                      aria-label={`Scroll to ${t.name}`}
                      initial={{ opacity: 0, y: 20, scale: 0.86, rotate: -tiltDir * 1.5, zIndex: index + 1 }}
                      animate={{
                        opacity: 1,
                        y: [0, -7, 0],
                        rotate: [0, tiltDir, 0],
                        scale: [1, 1.1, 1],
                        zIndex: [index + 1, 20, index + 1],
                      }}
                      whileHover={{
                        y: -8,
                        scale: 1.22,
                        rotate: 0,
                        zIndex: 30,
                        transition: { type: 'spring', stiffness: 420, damping: 20 },
                      }}
                      whileTap={{ scale: 0.94 }}
                      transition={{
                        opacity: {
                          delay: 0.18 + Math.min(index * 0.04, 0.48),
                          duration: 0.45,
                          ease: SPA_EASE,
                        },
                        y: {
                          delay: 0.55 + waveDelay,
                          duration: floatDuration,
                          repeat: Infinity,
                          repeatDelay: waveRepeatDelay,
                          times: [0, 0.5, 1],
                          ease: [0.37, 0, 0.63, 1],
                        },
                        rotate: {
                          delay: 0.55 + waveDelay,
                          duration: floatDuration,
                          repeat: Infinity,
                          repeatDelay: waveRepeatDelay,
                          times: [0, 0.5, 1],
                          ease: [0.37, 0, 0.63, 1],
                        },
                        scale: {
                          delay: 0.55 + waveDelay,
                          duration: floatDuration,
                          repeat: Infinity,
                          repeatDelay: waveRepeatDelay,
                          times: [0, 0.5, 1],
                          ease: [0.37, 0, 0.63, 1],
                        },
                        zIndex: {
                          delay: 0.55 + waveDelay,
                          duration: floatDuration,
                          repeat: Infinity,
                          repeatDelay: waveRepeatDelay,
                          times: [0, 0.5, 1],
                        },
                      }}
                      className="group relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ff9808] origin-center will-change-transform shrink-0 overflow-hidden border-2 border-[#eccea8]/75 hover:border-[#ff9808] shadow-[0_6px_16px_rgba(0,0,0,0.4)] hover:shadow-[0_12px_26px_rgba(255,152,8,0.35)] bg-white/10 transition-colors duration-200"
                    >
                      {showShimmer && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-xl bg-white/10 animate-pulse"
                        />
                      )}
                      {thumbSrc && (
                        <img
                          src={thumbSrc}
                          alt={hdSrc ? '' : t.name}
                          aria-hidden={Boolean(hdSrc) || undefined}
                          decoding="sync"
                          className="w-full h-full object-cover object-top"
                        />
                      )}
                      {hdSrc && (
                        <img
                          src={hdSrc}
                          alt={t.name}
                          fetchPriority={index < 4 ? 'high' : 'low'}
                          decoding="async"
                          onLoad={() =>
                            setLoadedAvatarSrcs((prev) =>
                              prev[hdSrc] ? prev : { ...prev, [hdSrc]: true }
                            )
                          }
                          className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 ${
                            isHdLoaded ? 'opacity-100' : 'opacity-0'
                          }`}
                          referrerPolicy="no-referrer"
                        />
                      )}
                      {/* Diagonal amber shimmer sheen synchronized with wave */}
                      <motion.span
                        aria-hidden="true"
                        initial={{ x: '-140%', opacity: 0 }}
                        animate={{ x: ['-140%', '140%'], opacity: [0, 0.55, 0] }}
                        transition={{
                          delay: 0.7 + waveDelay,
                          duration: 1.1,
                          repeat: Infinity,
                          repeatDelay: Math.max(floatDuration + waveRepeatDelay - 1.1, 1.5),
                          ease: 'easeInOut',
                        }}
                        className="pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-[#ff9808]/45 to-transparent"
                      />
                    </motion.button>
                  );
                })
              )}
            </div>
            )}
            <p className="text-xs sm:text-sm text-white/80 font-light">
              {hero.socialProofText}
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Clean Architectural Sanctuary Strip (Zero-Pill Metadata) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.45, ease: SPA_EASE }}
        className="relative z-10 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 border-t border-white/15"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75 font-light tracking-wide">
          {isContentLoading ? (
            <>
              <div className="h-3.5 w-64 rounded bg-white/10 animate-pulse" />
              <div className="h-3.5 w-44 rounded bg-white/10 animate-pulse" />
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                <span className="text-[#eccea8] font-medium">DHA Karachi</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>{contact.workingHours}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>{contact.displayPhone}</span>
              </div>

              <div className="flex items-center gap-4 text-white/70">
                <a
                  href={contact.facebookUrl || 'https://facebook.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#eccea8] transition-colors text-xs"
                  aria-label="Facebook"
                >
                  Facebook
                </a>
                <span aria-hidden="true" className="text-white/25">/</span>
                <a
                  href={contact.instagramUrl || 'https://instagram.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#eccea8] transition-colors text-xs"
                  aria-label="Instagram"
                >
                  Instagram
                </a>
                <span aria-hidden="true" className="text-white/25">/</span>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#eccea8] transition-colors text-xs"
                  aria-label="WhatsApp"
                >
                  WhatsApp
                </a>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </section>
  );
};
