import { useState, useMemo } from 'react';
import { Send, Check, AlertCircle, RotateCcw, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Select } from '@animate-ui/react/primitives/base-ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RippleButton } from '@/components/ui/ripple-button';
import { cn } from '@/lib/utils';

const inputClasses = cn(
  'w-full rounded-md p-2 text-[10px] md:text-xs text-base-content bg-theme',
  'border border-solid border-gray-300 dark:border-white/20',
  'focus:border-primary focus:outline-none focus-visible:ring-1 focus-visible:ring-primary',
  'placeholder:text-base-content/40'
);

const emailformat = cn(
  'text-[10px] md:text-xs px-1.5 py-0.5 rounded',
  'border border-transparent',
  'bg-base-content/7 text-base-content',
  'hover:border-base-content/30 hover:bg-base-content/20 hover:font-bold',
  'transition-all duration-300'
);

// Forces every checkbox row to span the full width and start at the left edge
const checkboxRow = 'w-full justify-start';
const checkboxLabel = 'text-[10px] md:text-xs font-semibold text-base-content leading-tight';

const SYSTEM_CATEGORIES = [
  'Full-Stack Web App',
  'E-Commerce / Store',
  'Admin / Management System',
  'Landing Page / Showcase',
  'API & Backend Service',
  'Other / Custom System',
];

const PRICE_RANGES = {
  PHP: [
    '< ₱5,000',
    '₱5,000 - ₱15,000',
    '₱15,000 - ₱30,000',
    '₱30,000 - ₱60,000',
    '₱60,000+',
    'Flexible / Open',
  ],
  USD: [
    '< $100',
    '$100 - $300',
    '$300 - $600',
    '$600 - $1,200',
    '$1,200+',
    'Flexible / Open',
  ],
};

const TIMELINE_OPTIONS = [
  'Urgent (1–2 weeks)',
  'Standard (1 month)',
  '2–3 months',
  'Flexible / No rush',
];

function SelectField({ items, value, onValueChange, ariaLabel, placeholder }) {
  return (
    <Select.Root items={items} value={value} onValueChange={(v) => v && onValueChange(v)}>
      <Select.Trigger aria-label={ariaLabel}>
        <Select.Value placeholder={placeholder} />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger={false} sideOffset={4}>
          <Select.Popup>
            <Select.List>
              {items.map((item) => (
                <Select.Item key={item.value} value={item.value}>
                  <Select.ItemText>{item.label}</Select.ItemText>
                  <Select.ItemIndicator />
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

export default function ContactForm() {
  // Checklist state ("message" is default and locked)
  const [checks, setChecks] = useState({
    build: false,
    timeline: false,
  });

  // Build section state
  const [selectedCategory, setSelectedCategory] = useState(SYSTEM_CATEGORIES[0]);
  const [customCategory, setCustomCategory] = useState('');
  const [currency, setCurrency] = useState('PHP');
  const [selectedPriceRange, setSelectedPriceRange] = useState(PRICE_RANGES.PHP[1]);

  // Timeline section state
  const [selectedTimeline, setSelectedTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [targetDate, setTargetDate] = useState('');

  // Core message fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const categoryItems = useMemo(
    () => SYSTEM_CATEGORIES.map((c) => ({ label: c, value: c })),
    []
  );
  const priceItems = useMemo(
    () => PRICE_RANGES[currency].map((r) => ({ label: r, value: r })),
    [currency]
  );
  const timelineItems = useMemo(
    () => TIMELINE_OPTIONS.map((t) => ({ label: t, value: t })),
    []
  );

  const toggleCheck = (key, value) => {
    setChecks((prev) => ({ ...prev, [key]: value }));
    if (status !== 'idle' && status !== 'submitting') {
      setStatus('idle');
    }
  };

  const handleCurrencyChange = (curr) => {
    setCurrency(curr);
    setSelectedPriceRange(PRICE_RANGES[curr][1]);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status !== 'idle' && status !== 'submitting') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const categoryTitle =
      selectedCategory === 'Other / Custom System' && customCategory.trim()
        ? `Custom (${customCategory.trim()})`
        : selectedCategory;

    const tags = ['Message'];
    if (checks.build) tags.push(`Build: ${categoryTitle} (${currency} ${selectedPriceRange})`);
    if (checks.timeline) tags.push(`Timeline: ${selectedTimeline}`);

    const subjectText = formData.subject.trim()
      ? formData.subject.trim()
      : tags.join(' · ');

    const formattedSubject = `[${tags[0]}${tags.length > 1 ? ` + ${tags.slice(1).join(' | ')}` : ''}] ${subjectText} — from ${formData.name.trim()}`;

    const messageSections = [
      `=== DIRECT MESSAGE ===`,
      formData.subject.trim() ? `• Subject: ${formData.subject.trim()}` : null,
      formData.message.trim(),
    ].filter(Boolean);

    if (checks.build) {
      messageSections.push(
        '',
        `=== SYSTEM BUILD & PRICING ===`,
        `• System Category: ${categoryTitle}`,
        `• Price Range: ${selectedPriceRange} (${currency})`
      );
    }

    if (checks.timeline) {
      messageSections.push(
        '',
        `=== TIMELINE & DEADLINE ===`,
        `• Target Timeline: ${selectedTimeline}`,
        targetDate.trim() ? `• Target Date: ${targetDate.trim()}` : null
      );
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/jingjing052704@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          _subject: formattedSubject,
          message: messageSections.filter((s) => s !== null).join('\n'),
        }),
      });

      const data = await response.json();

      if (response.ok && (data.success === 'true' || data.success === true || response.status === 200)) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setCustomCategory('');
        setTargetDate('');
      } else {
        throw new Error(data.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again later.');
    }
  };

  const handleReset = () => {
    setChecks({ build: false, timeline: false });
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSelectedCategory(SYSTEM_CATEGORIES[0]);
    setCustomCategory('');
    setCurrency('PHP');
    setSelectedPriceRange(PRICE_RANGES.PHP[1]);
    setSelectedTimeline(TIMELINE_OPTIONS[1]);
    setTargetDate('');
    setStatus('idle');
    setErrorMessage('');
  };

  const hasChanges =
    checks.build ||
    checks.timeline ||
    formData.name ||
    formData.email ||
    formData.subject ||
    formData.message ||
    customCategory ||
    targetDate;

  const submitLabel = checks.build ? 'Send Build Inquiry' : 'Send Message';

  return (
    <div className="space-y-3">
      {/* Category Title & Direct Email */}
      <div>
        <h3 className="text-[10px] md:text-xs text-base-content">
          Send a Message / Inquire : <span className={emailformat}>jingjing052704@gmail.com</span>
        </h3>
      </div>

      {/* Checklist Above the Form */}
      <div className="py-1">
        <div className="flex flex-col items-start gap-2.5">
          {/* Default locked checkbox */}
          <Checkbox isSelected={true} isDisabled={true} className={checkboxRow}>
            <span className={checkboxLabel}>Send a message</span>
          </Checkbox>

          {/* Checklist 2: Build a system */}
          <Checkbox
            isSelected={checks.build}
            onChange={(val) => toggleCheck('build', val)}
            className={checkboxRow}
          >
            <span className={checkboxLabel}>Want to build something?</span>
          </Checkbox>

          {/* Checklist 3: Target timeline */}
          <Checkbox
            isSelected={checks.timeline}
            onChange={(val) => toggleCheck('timeline', val)}
            className={checkboxRow}
          >
            <span className={checkboxLabel}>Have a target timeline?</span>
          </Checkbox>
        </div>
      </div>

      {/* Main Form Card Container */}
      <div className="p-3 md:p-4 rounded-lg bg-textured border border-black/20 dark:border-white/20 space-y-3.5">
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Dynamic Section 1: Build a system (System Category & Price Range) */}
          <AnimatePresence initial={false}>
            {checks.build && (
              <motion.div
                key="section-build"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 pb-3 border-b border-gray-300 dark:border-white/20"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* System Category */}
                  <div className="space-y-1">
                    <div className="flex items-center min-h-[22px]">
                      <label className="block text-[8px] md:text-[10px] font-semibold text-base-content/80">
                        System Category :
                      </label>
                    </div>

                    <SelectField
                      items={categoryItems}
                      value={selectedCategory}
                      onValueChange={setSelectedCategory}
                      ariaLabel="System Category"
                      placeholder="Select system category"
                    />

                    {selectedCategory === 'Other / Custom System' && (
                      <div className="pt-1">
                        <input
                          type="text"
                          value={customCategory}
                          onChange={(e) => setCustomCategory(e.target.value)}
                          placeholder="Specify system type (e.g. Mobile App, Bot)..."
                          className={cn(inputClasses, 'text-[9px] md:text-[10px]')}
                        />
                      </div>
                    )}
                  </div>

                  {/* Price Range & Currency */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between min-h-[22px]">
                      <label className="block text-[8px] md:text-[10px] font-semibold text-base-content/80">
                        Price Range :
                      </label>

                      <div className="inline-flex rounded p-0.5 border border-gray-300 dark:border-white/20 bg-base-content/5">
                        <RippleButton
                          type="button"
                          variant={currency === 'PHP' ? 'default' : 'ghost'}
                          size="xs"
                          onClick={() => handleCurrencyChange('PHP')}
                          className={cn(
                            'border-0',
                            currency === 'PHP'
                              ? 'font-bold'
                              : 'text-base-content/60 hover:text-base-content hover:bg-transparent'
                          )}
                        >
                          ₱ PHP
                        </RippleButton>
                        <RippleButton
                          type="button"
                          variant={currency === 'USD' ? 'default' : 'ghost'}
                          size="xs"
                          onClick={() => handleCurrencyChange('USD')}
                          className={cn(
                            'border-0',
                            currency === 'USD'
                              ? 'font-bold'
                              : 'text-base-content/60 hover:text-base-content hover:bg-transparent'
                          )}
                        >
                          $ USD
                        </RippleButton>
                      </div>
                    </div>

                    <SelectField
                      items={priceItems}
                      value={selectedPriceRange}
                      onValueChange={setSelectedPriceRange}
                      ariaLabel="Price Range"
                      placeholder="Select target budget"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Dynamic Section 2: Target Timeline */}
          <AnimatePresence initial={false}>
            {checks.timeline && (
              <motion.div
                key="section-timeline"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 pb-3 border-b border-gray-300 dark:border-white/20"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-[8px] md:text-[10px] font-semibold text-base-content/80">
                      Target Timeline :
                    </label>
                    <SelectField
                      items={timelineItems}
                      value={selectedTimeline}
                      onValueChange={setSelectedTimeline}
                      ariaLabel="Target Timeline"
                      placeholder="Select timeline"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="targetDate" className="block text-[8px] md:text-[10px] font-semibold text-base-content/80">
                      Target Date (Optional) :
                    </label>
                    <input
                      id="targetDate"
                      type="date"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      className={inputClasses}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Default Section: Send a Message (Name, Email, Optional Subject, Message) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="name" className="block text-[8px] md:text-[10px] text-base-content/80">
                Your Name <span className="text-error">*</span> :
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Juan Dela Cruz"
                className={inputClasses}
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="email" className="block text-[8px] md:text-[10px] text-base-content/80">
                Your Email <span className="text-error">*</span> :
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. juan@example.com"
                className={inputClasses}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="subject" className="block text-[8px] md:text-[10px] text-base-content/80">
              Subject (Optional) :
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g. Quick question / System inquiry / Interview invite"
              className={inputClasses}
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="message" className="block text-[8px] md:text-[10px] text-base-content/80">
              {checks.build ? 'System Details / Message * :' : 'Message * :'}
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder={
                checks.build
                  ? 'Describe what you want to build: key features, references, or goals...'
                  : 'Write your message or questions here...'
              }
              className={cn(inputClasses, 'resize-y min-h-[90px]')}
            />
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <RippleButton
              type="submit"
              variant="outline"
              size="sm"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-3 w-3 md:h-3.5 md:w-3.5 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="h-3 w-3 md:h-3.5 md:w-3.5" />
                  <span>{submitLabel}</span>
                </>
              )}
            </RippleButton>

            {hasChanges && (
              <RippleButton
                type="button"
                variant="outline"
                size="sm"
                onClick={handleReset}
                disabled={status === 'submitting'}
                className="text-base-content/60"
                title="Reset form"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </RippleButton>
            )}
          </div>
        </form>

        {/* Status Alerts */}
        {status === 'success' && (
          <div className="p-2.5 rounded-md bg-success/15 border border-success/30 text-[10px] md:text-xs text-base-content flex items-start gap-2 animate-in fade-in duration-300">
            <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-semibold text-success">Message sent successfully!</p>
              <p className="text-base-content/80 text-[8px] md:text-[10px]">
                Thank you for reaching out. Your submission has been delivered directly to my inbox and I will respond to your email soon.
              </p>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="p-2.5 rounded-md bg-error/15 border border-error/30 text-[10px] md:text-xs text-base-content flex items-start gap-2 animate-in fade-in duration-300">
            <AlertCircle className="h-4 w-4 text-error shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-semibold text-error">Failed to send message</p>
              <p className="text-base-content/80 text-[8px] md:text-[10px]">
                {errorMessage || 'Please check your connection or try again later.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}