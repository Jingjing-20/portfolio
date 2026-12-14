import { TECH_STACK } from '@/components/resume_sections/stack/stack_data';
import { cn } from '@/lib/utils';
import { RippleButton } from '@/components/ui/ripple-button';

const techBadgeClasses = cn(
  'text-[10px] md:text-xs px-1.5 py-0.5 rounded',
  'border border-transparent',
  'bg-base-content/7 text-base-content',
  'hover:border-base-content/30 hover:bg-base-content/20 hover:font-bold',
  'transition-all duration-300'
);

export default function TechStack() {
  const renderStackCategory = (stackCategory) => (
    <div key={stackCategory.category}>
      <div className="mb-2">
        <h3 className="text-[10px] md:text-xs text-base-content">
          {stackCategory.category} :
        </h3>
        <p className="text-[8px] md:text-[10px] text-base-content/50">
          {stackCategory.description}
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {stackCategory.tools.map((tool) => (
            <div
              key={tool}
              className={techBadgeClasses}
            >
              <span>{tool}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section id="stack" className="scroll-mt-24">
      <header className="pt-15 mb-6">
      </header>

      <div className="space-y-4 md:space-y-6">
        {TECH_STACK.map(renderStackCategory)}
      </div>
    </section>
  );
}
