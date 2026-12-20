import React from 'react';
import { motion } from 'motion/react';
import { useContent } from '../context/ContentContext.tsx';
import { FadeUp, StaggerGrid, staggerItemVariants } from './MotionPrimitives.tsx';

export const HowItWorks: React.FC = () => {
  const { content } = useContent();
  const { howItWorks } = content;

  return (
    <section className="py-24 bg-[#faf4ec] text-[#2f2e2e] border-t border-[#e4ceb2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-7 bg-[#a98585]" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.24em] text-[#7a5656] font-semibold">
                {howItWorks.kicker}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-[#494848] leading-[1.12] text-balance">
              {howItWorks.title}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#655f5e] font-light leading-relaxed max-w-md">
            {howItWorks.subtitle}
          </p>
        </FadeUp>

        {/* Connected Architectural Step Strip */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" staggerDelay={0.09}>
          {howItWorks.steps.map((step) => (
            <motion.div
              key={step.number}
              variants={staggerItemVariants}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="pt-7 border-t-2 border-[#494848]/15 hover:border-[#ff9808] transition-colors duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="text-4xl sm:text-5xl font-display italic font-light text-[#a98585] group-hover:text-[#494848] transition-colors mb-5 tabular-nums">
                  {step.number}
                </div>
                <h3 className="text-2xl font-display font-medium text-[#494848] mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#655f5e] font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};
