import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useContent, isPendingMediaUrl } from '../context/ContentContext.tsx';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FadeUp, SPA_EASE, VIEWPORT_CONFIG } from './MotionPrimitives.tsx';
import { buildServiceBookingWhatsAppUrl } from '../utils/whatsapp.ts';

interface ServicesSectionProps {
  onSelectService: (service: any) => void;
  onBookService: (service: any) => void;
  onExploreAll?: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onBookService,
  onExploreAll,
}) => {
  const { content, isContentLoading } = useContent();
  const services = content.services;
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [loadedImgSrcs, setLoadedImgSrcs] = useState<Record<string, boolean>>({});

  const filteredServices =
    activeCategory === 'all'
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-white text-[#2f2e2e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-7 bg-[#a98585]" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.24em] text-[#7a5656] font-semibold">
                Curated Therapies
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-[#494848] leading-[1.12] text-balance">
              Experience Professional Massage Care in Karachi
            </h2>
          </div>

          {onExploreAll && (
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreAll}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#faf4ec] bg-[#494848] hover:bg-[#343333] rounded-full shadow-sm transition-colors duration-200 self-start md:self-auto cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-4 h-4 text-[#ff9808]" />
            </motion.button>
          )}
        </FadeUp>

        {/* Segmented Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto p-1.5 bg-[#f5e9d9] rounded-full w-fit max-w-full mb-10 no-scrollbar border border-[#e4ceb2]">
          {[
            { id: 'all', label: 'All Therapies' },
            { id: 'relaxation', label: 'Relaxation' },
            { id: 'therapeutic', label: 'Therapeutic' },
            { id: 'specialty', label: 'Hot Stone & Special' },
            { id: 'couples', label: 'Couples Suites' },
          ].map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#2f2e2e]'
                    : 'text-[#655f5e] hover:text-[#343333]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="service-category-active"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#ff9808] rounded-full shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modern Editorial Service Cards */}
        {isContentLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="bg-[#faf4ec] rounded-3xl overflow-hidden border border-[#e4ceb2] animate-pulse"
              >
                <div className="h-64 bg-[#ece8df]" />
                <div className="p-6 sm:p-7 space-y-3">
                  <div className="h-3 w-28 bg-[#e4ceb2] rounded" />
                  <div className="h-6 w-3/4 bg-[#e4ceb2] rounded" />
                  <div className="h-4 w-full bg-[#f0e1cd] rounded" />
                  <div className="h-4 w-2/3 bg-[#f0e1cd] rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service, idx) => (
              <motion.article
                layout
                key={service.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={VIEWPORT_CONFIG}
                whileHover={{ y: -5 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.22),
                  ease: SPA_EASE,
                }}
                className="bg-[#faf4ec] rounded-2xl overflow-hidden border border-[#e4ceb2] hover:border-[#ff9808] hover:shadow-[0_18px_40px_rgba(73,72,72,0.1)] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Clean Editorial Photography */}
                  <div
                    onClick={() => onSelectService(service)}
                    className="relative h-64 overflow-hidden bg-[#ece8df] cursor-pointer"
                  >
                    {(!isPendingMediaUrl(service.image) && loadedImgSrcs[service.image]) ? null : (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[#ece8df] animate-pulse"
                      />
                    )}
                    {!isPendingMediaUrl(service.image) && (
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="eager"
                        fetchPriority="low"
                        decoding="async"
                        onLoad={() =>
                          setLoadedImgSrcs((prev) =>
                            prev[service.image] ? prev : { ...prev, [service.image]: true }
                          )
                        }
                        className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
                          loadedImgSrcs[service.image] ? 'opacity-100' : 'opacity-0'
                        }`}
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#343333]/55 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-white/90 font-light">
                      <span>{service.duration}</span>
                      <span className="inline-flex items-center gap-1 text-[#eccea8] font-medium">
                        Explore
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    {/* Zero-Pill Unboxed Metadata Line */}
                    <div className="flex items-center gap-2 text-xs text-[#7a5656] font-medium mb-2.5 truncate">
                      <span>{service.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{service.focusArea}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 mb-3">
                      <h3
                        onClick={() => onSelectService(service)}
                        className="text-2xl font-display font-medium text-[#494848] group-hover:text-[#7a5656] transition-colors cursor-pointer leading-snug"
                      >
                        {service.title}
                      </h3>
                      <span className="text-base font-semibold text-[#494848] tabular-nums whitespace-nowrap shrink-0">
                        {service.priceFormatted || `PKR ${service.price.toLocaleString()}`}
                      </span>
                    </div>

                    <p className="text-sm text-[#655f5e] font-light leading-relaxed line-clamp-2">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-[#eccea8] flex items-center gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onSelectService(service)}
                    className="py-2.5 px-4 text-xs font-medium text-[#494848] hover:bg-[#eccea8]/60 border border-[#d8be9f] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Details
                  </motion.button>
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={buildServiceBookingWhatsAppUrl(content.contact, service)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-4 text-xs font-bold tracking-wider uppercase text-[#2f2e2e] bg-[#ff9808] hover:bg-[#ffa726] rounded-full transition-colors cursor-pointer text-center whitespace-nowrap"
                  >
                    Book Session
                  </motion.a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        )}
      </div>
    </section>
  );
};
