import { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  Tilt,
  TiltContent,
} from '@/components/animate-ui/primitives/effects/tilt';
import CertificateDialog from '@/components/resume_sections/certificates/CertificateDialog';
import { CERTIFICATE_CATEGORIES } from '@/components/resume_sections/certificates/certificates_data';

function CertIcon({ size = 32 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none">
        <path fill="currentColor" d="M4 3h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3l-3 4l-3-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2m4 11.5l1.5 2l1.5-2l-1.5-2zm7-7.5a3 3 0 1 0 0 6a3 3 0 0 0 0-6m-5 3a5 5 0 1 1 10 0a5 5 0 0 1-10 0" />
      </g>
    </svg>
  );
}

const formatDate = (dateString) => {
  if (!dateString) return null;
  const date = new Date(dateString);
  return date.getFullYear();
};

export default function Certificates() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="certificates" className="scroll-mt-24 max-w-2xl mx-auto">
      {/* Header */}
      <header className="pt-20 md:pt-10 mb-3">
        <div>
          <p className="text-base-content text-md md:text-lg lg:text-xl font-bold">
            Certificates
          </p>
          <p className="text-[10px] md:text-xs text-base-content/50">
            Certifications and technical training
          </p>
        </div>
      </header>

      <hr className="mb-3 md:mb-6 mt-3 border-base-content" />

      {/* Categorized Certificates */}
      <div className="space-y-6 md:space-y-8">
        {CERTIFICATE_CATEGORIES.map((category) => (
          <article key={category.category}>
            <div className="mb-2">
              <h3 className="text-[10px] md:text-xs text-base-content">
                {category.category} :
              </h3>
              <p className="text-[8px] md:text-[10px] text-base-content/50">
                {category.description}
              </p>
            </div>

            {/* Certificate Grid Layout */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {category.items.map((cert) => {
                const CertIconComp = cert.icon;
                const year = formatDate(cert.issuedDate);
                return (
                  <Tilt
                    key={cert.id}
                    maxTilt={22}
                    perspective={800}
                    className="h-full"
                    onClick={() => setActiveCert(cert)}
                  >
                    <TiltContent
                      className={cn(
                        'group relative flex flex-col justify-between p-0.5 rounded-lg  h-full select-none cursor-pointer',
                        'bg-textured border border-solid border-gray-300 dark:border-white/20',
                        'hover-card-border'
                      )}
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveCert(cert)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          setActiveCert(cert);
                        }
                      }}
                    >
                      <div className="flex-1 flex flex-col justify-between p-2 rounded-md border border-dashed border-base-content/20 dark:border-white/20">
                        {/* Top Row: Icon (left) + Year (right) */}
                        <div className="flex justify-between items-start w-full mb-3">
                          <div className="flex items-center justify-center size-8 md:size-9 rounded-md bg-textured border border-solid border-gray-300 dark:border-white/20 p-1 group-hover:shadow-sm transition-shadow grayscale">
                            {CertIconComp ? (
                              <CertIconComp />
                            ) : (
                              <CertIcon size={20} />
                            )}
                          </div>
                          {year && (
                            <span className="text-[7px] md:text-[8px] px-1 py-0.5 rounded bg-base-content/10 text-base-content font-medium grayscale whitespace-nowrap shrink-0">
                              {year}
                            </span>
                          )}
                        </div>

                        <div>
                          {/* Organization Title */}
                          <p className="text-[8px] md:text-[10px] font-medium text-base-content/60 line-clamp-1 mb-1">
                            {cert.org}
                          </p>

                          {/* Certificate Name */}
                          <h4 className="text-[10px] md:text-xs font-semibold text-base-content line-clamp-2 leading-snug">
                            {cert.title}
                          </h4>
                        </div>
                      </div>
                    </TiltContent>
                  </Tilt>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      <CertificateDialog
        cert={activeCert}
        open={activeCert !== null}
        onClose={() => setActiveCert(null)}
      />
    </section>
  );
}