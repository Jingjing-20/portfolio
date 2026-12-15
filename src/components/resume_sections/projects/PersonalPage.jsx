import { ArrowLeft } from 'lucide-react';
import { SquareArrowOutUpRight } from '@/components/animate-ui/icons/square-arrow-out-up-right';
import { MotionCarousel } from '@/components/animate-ui/components/community/motion-carousel';
import { RippleButton } from '@/components/ui/ripple-button';
import { cn } from '@/lib/utils';
import ScrollReveal from '@/components/ScrollReveal';

const techBadgeClasses = cn(
  'text-[10px] md:text-xs px-1.5 py-0.5 rounded',
  'border border-transparent',
  'bg-base-content/7 text-base-content',
  'hover:border-base-content/30 hover:bg-base-content/20 hover:font-bold',
  'transition-all duration-300'
);

const SectionLabel = ({ label }) => (
  <h3 className="text-[10px] md:text-xs p-1 rounded-sm text-white dark:text-black bg-black dark:bg-white inline-flex">
    {label}
  </h3>
);

export function PersonalPage({ personal, onBack, onClose }) {
  const handleBack = () => {
    if (onBack) onBack();
    else if (onClose) onClose();
  };

  if (!personal) return null;

  const hasImages = Array.isArray(personal.images) && personal.images.length > 0;
  const hasMultipleImages = Array.isArray(personal.images) && personal.images.length > 1;
  const hasLivePreview = Boolean(personal.livePreview);

  const handleOpenLive = () => {
    if (personal.livePreview) {
      window.open(personal.livePreview, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <ScrollReveal animation="fadeInUp" duration="0.4s">
      <section className="scroll-mt-24 space-y-4 md:space-y-6">

        {/* Back button only */}
        <header className="pt-20">
          <RippleButton
            type="button"
            variant="outline"
            size="icon"
            onClick={handleBack}
            aria-label="Back to projects"
          >
            <ArrowLeft className="h-3 w-3 md:h-4 md:w-4" />
          </RippleButton>
        </header>

        {/* Image / Carousel */}
        {hasImages && (
          hasMultipleImages ? (
            <div className="w-full">
              <MotionCarousel slides={personal.images} />
            </div>
          ) : (
            <div className="overflow-hidden border-2 border-gray-300 dark:border-white/20 p-1.5 md:p-3 rounded-lg bg-base-300/30">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md bg-base-300">
                <img
                  src={personal.images[0].src}
                  alt={personal.images[0].alt ?? personal.type}
                  className="w-full h-full object-contain object-center"
                />
              </div>
            </div>
          )
        )}

        {/* Title + meta below image */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-base-content text-lg md:text-xl lg:text-2xl font-bold">
              {personal.title}
            </p>
            {(personal.type || personal.organization) && (
              <p className="text-[10px] md:text-xs text-base-content/60 mt-0.5">
                {personal.type || personal.organization}
              </p>
            )}
          </div>
          {hasLivePreview && (
            <RippleButton
              type="button"
              variant="outline"
              size="icon"
              onClick={handleOpenLive}
              aria-label="View live site"
              className="shrink-0"
            >
              <SquareArrowOutUpRight size={14} className="h-3 w-3 md:h-4 md:w-4" />
            </RippleButton>
          )}
        </div>

        {/* Rest of content */}
        <div className="space-y-6 md:space-y-8">

          {personal.description && (
            <div className="space-y-1">
              <SectionLabel label="Description" />
              <p className="text-xs md:text-sm text-base-content leading-relaxed mt-1">
                {personal.description}
              </p>
            </div>
          )}

          {personal.purpose && (
            <div className="space-y-1">
              <SectionLabel label="Purpose" />
              <p className="text-xs md:text-sm text-base-content leading-relaxed mt-1">
                {personal.purpose}
              </p>
            </div>
          )}

          {Array.isArray(personal.features) && personal.features.length > 0 && (
            <div className="space-y-2">
              <SectionLabel label="Features" />
              <div className="space-y-1 mt-1">
                {personal.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 p-1 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-base-content/80 shrink-0 mt-1.5" />
                    <span className="text-xs md:text-sm text-base-content leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(personal.techStack) && personal.techStack.length > 0 && (
            <div className="space-y-2">
              <SectionLabel label="Stack" />
              <div className="flex flex-wrap items-center gap-2 mt-1">
                {personal.techStack.map((item, index) => (
                  <div key={index} className={techBadgeClasses}>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </ScrollReveal>
  );
}

export default PersonalPage;
