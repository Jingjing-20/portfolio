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
    <section id="socials" className="scroll-mt-24">
      {/* Header */}
      <header className="pt-15 mb-6">
      </header>

      {/* Single Category Social Badges */}
      <div>
        <div className="mb-2">
          <h3 className="text-[10px] md:text-xs p-1 rounded-sm text-white dark:text-black bg-black dark:bg-white inline-flex">
            Profiles & Accounts:
          </h3>
        </div>

        <div className="space-y-2">
          <p className="text-[10px] md:text-xs text-base-content/60">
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
