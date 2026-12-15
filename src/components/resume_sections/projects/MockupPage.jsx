import { ArrowLeft } from 'lucide-react';
import { SquareArrowOutUpRight } from '@/components/animate-ui/icons/square-arrow-out-up-right';
import { RippleButton } from '@/components/ui/ripple-button';
import { cn } from '@/lib/utils';
import ScrollReveal from '@/components/ScrollReveal';

const SectionLabel = ({ label }) => (
  <h3 className="text-[10px] md:text-xs p-1 rounded-sm text-white dark:text-black bg-black dark:bg-white inline-flex">
    {label}
  </h3>
);

export function MockupPage({ mockup, onBack, onClose }) {
  const handleBack = () => {
    if (onBack) onBack();
    else if (onClose) onClose();
  };

  if (!mockup) return null;

  const hasLivePreview = Boolean(mockup.livePreview);

  const handleOpenLive = () => {
    if (mockup.livePreview) {
      window.open(mockup.livePreview, '_blank', 'noopener,noreferrer');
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

        {/* Preview Image */}
        {mockup.previewImage && (
          <div className="overflow-hidden border-2 border-gray-300 dark:border-white/20 p-1.5 md:p-3 rounded-lg bg-base-300/30">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md bg-base-300">
              <img
                src={mockup.previewImage}
                alt={mockup.name}
                className="w-full h-full object-contain object-center"
              />
            </div>
          </div>
        )}

        {/* Title + meta below image */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-base-content text-lg md:text-xl lg:text-2xl font-bold">
              {mockup.name}
            </p>
            {mockup.type && (
              <p className="text-[10px] md:text-xs text-base-content/60 mt-0.5">
                {mockup.type}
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
        <div className="space-y-4">

          {mockup.category && (
            <div className="space-y-1">
              <SectionLabel label="Category" />
              <p className="text-xs md:text-sm text-base-content leading-relaxed mt-1">
                {mockup.category}
              </p>
            </div>
          )}

          {mockup.format && (
            <div className="space-y-1">
              <SectionLabel label="Format" />
              <p className="text-xs md:text-sm text-base-content leading-relaxed mt-1">
                {mockup.format}
              </p>
            </div>
          )}

          {mockup.styling && (
            <div className="space-y-1">
              <SectionLabel label="Styling" />
              <p className="text-xs md:text-sm text-base-content leading-relaxed mt-1">
                {mockup.styling}
              </p>
            </div>
          )}

          {Array.isArray(mockup.features) && mockup.features.length > 0 && (
            <div className="space-y-2">
              <SectionLabel label="Features" />
              <div className="space-y-1 mt-1">
                {mockup.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 p-1 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-base-content/80 shrink-0 mt-1.5" />
                    <span className="text-xs md:text-sm text-base-content leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(mockup.details) && mockup.details.length > 0 && (
            <div className="space-y-2">
              <SectionLabel label="Key Features" />
              <div className="space-y-1 mt-1">
                {mockup.details.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-1 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-base-content/80 shrink-0 mt-1.5" />
                    <span className="text-xs md:text-sm text-base-content leading-relaxed">{item}</span>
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

export default MockupPage;
