import { useState } from 'react';
import { CONTACT_LINKS } from '@/components/resume_sections/socials/contact_data';
import ContactDialog from '@/components/resume_sections/socials/ContactDialog';
import ContactForm from '@/components/resume_sections/socials/ContactForm';
import { RippleButton } from '@/components/ui/ripple-button';

const SOCIAL_ITEMS = ['github', 'linkedin', 'instagram', 'facebook', 'threads', 'twitter'];

export default function Socials() {
  const [selectedContact, setSelectedContact] = useState(null);

  const contactMap = new Map(CONTACT_LINKS.map((item) => [item.id, item]));
  const contacts = SOCIAL_ITEMS.map((id) => contactMap.get(id)).filter(Boolean);

  return (
    <section id="socials" className="scroll-mt-24 max-w-2xl mx-auto">
      {/* Header */}
      <header className="pt-20 md:pt-10 mb-3">
        <div>
          <p className="text-base-content text-md md:text-lg lg:text-xl font-bold">
            Contact
          </p>
          <p className="text-[10px] md:text-xs text-base-content/50">
            Connect and reach out
          </p>
        </div>
      </header>

      <hr className="mb-3 md:mb-6 mt-3 border-base-content" />

      {/* Single Category Social Badges */}
      <div>
        <div className="mb-2">
          <h3 className="text-[10px] md:text-xs text-base-content">
            Profiles & Accounts :
          </h3>
        </div>

        <div className="space-y-2">
          <p className="text-[8px] md:text-[10px] text-base-content/50">
            Software repositories, professional network, and personal channels
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {contacts.map((contact) => (
              <RippleButton
                key={contact.id}
                type="button"
                variant="badge"
                size="badge"
                className="hover:font-bold"
                onClick={() => setSelectedContact(contact)}
                aria-label={contact.label}
              >
                <span>{contact.label}</span>
              </RippleButton>
            ))}
          </div>
        </div>
      </div>

      <hr className="my-6" />

      {/* Direct Contact Form */}
      <ContactForm />

      {/* Contact Dialog */}
      <ContactDialog
        contact={selectedContact}
        open={selectedContact !== null}
        onClose={() => setSelectedContact(null)}
      />
    </section>
  );
}
