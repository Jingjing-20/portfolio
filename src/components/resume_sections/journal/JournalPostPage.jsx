import { ArrowLeft } from 'lucide-react';
import { RippleButton } from '@/components/ui/ripple-button';
import { cn } from '@/lib/utils';
import ScrollReveal from '@/components/ScrollReveal';

export function JournalPostPage({ post, onBack }) {
  if (!post) return null;

  return (
    <ScrollReveal animation="fadeInUp" duration="0.4s">
      <section className="scroll-mt-24 space-y-4 md:space-y-6">

        {/* Back button only */}
        <header className="pt-20">
          <RippleButton
            type="button"
            variant="outline"
            size="icon"
            onClick={onBack}
            aria-label="Back to journal"
          >
            <ArrowLeft className="h-3 w-3 md:h-4 md:w-4" />
          </RippleButton>
        </header>

        {/* Cover Photo */}
        <div className="overflow-hidden border-2 border-gray-300 dark:border-white/20 p-1.5 md:p-3 rounded-lg bg-base-300/30">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md bg-base-300">
            {post.coverImage ? (
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-contain object-center"
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full w-full gap-1.5 bg-base-200/20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-6 text-base-content/35"
                >
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
                <span className="text-[10px] md:text-xs tracking-wider uppercase font-mono text-base-content/50">
                  Journal Cover
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Title + metadata below image */}
        <div>
          <p className="text-base-content text-lg md:text-xl lg:text-2xl font-bold">
            {post.title}
          </p>
          <p className="text-[10px] md:text-xs text-base-content/60 mt-0.5">
            {post.date} · {post.readTime}
          </p>
        </div>

        {/* Subtitle / Overview */}
        {post.subtitle && (
          <p className="text-xs md:text-sm text-base-content/80 font-medium leading-relaxed italic border-l-2 border-base-content/40 pl-3">
            "{post.subtitle}"
          </p>
        )}

        {/* Article Body */}
        <div className="space-y-4">
          {post.content.map((block, index) => {
            if (block.type === 'heading') {
              return (
                <div key={index} className="pt-2">
                  <h3 className="text-[10px] md:text-xs p-1 rounded-sm text-white dark:text-black bg-black dark:bg-white inline-flex font-semibold">
                    {block.text}
                  </h3>
                </div>
              );
            }

            if (block.type === 'paragraph') {
              return (
                <p key={index} className="text-xs md:text-sm text-base-content leading-relaxed">
                  {block.text}
                </p>
              );
            }

            if (block.type === 'list') {
              return (
                <div key={index} className="space-y-1">
                  {block.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start gap-3 p-1 rounded-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-base-content/80 shrink-0 mt-1.5" />
                      <span className="text-xs md:text-sm text-base-content leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              );
            }

            return null;
          })}
        </div>
      </section>
    </ScrollReveal>
  );
}

export default JournalPostPage;
