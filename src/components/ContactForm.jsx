import React, { useState } from 'react';
import { Mail, Phone, MapPin, ChevronDown } from 'lucide-react';
import Button from './Button';
import { PRODUCTS } from '../data/products';

const SERVICES = [
  'AI & Intelligent Automation',
  'Enterprise Engineering',
  'Cloud & Platform Systems',
  'Data & Intelligence',
  'Quality & Reliability',
  'CTO as Service',
];

const PRODUCT_TITLES = PRODUCTS.map((product) => product.title);

const COUNTRY_CODES = [
  { code: '+91', flag: '🇮🇳', label: 'India' },
  { code: '+1', flag: '🇺🇸', label: 'United States' },
  { code: '+44', flag: '🇬🇧', label: 'United Kingdom' },
  { code: '+971', flag: '🇦🇪', label: 'United Arab Emirates' },
  { code: '+966', flag: '🇸🇦', label: 'Saudi Arabia' },
  { code: '+60', flag: '🇲🇾', label: 'Malaysia' },
  { code: '+63', flag: '🇵🇭', label: 'Philippines' },
  { code: '+353', flag: '🇮🇪', label: 'Ireland' },
];

/**
 * Shared "Let's build together" contact layout: heading, contact details and
 * enquiry form. Used by the Contact page and the Enquire Now overlay.
 *
 * - `initialInterest`: preselects a product (switches to Product Enquiry) or a
 *   service; any other value is offered as an extra service option.
 * - `onSubmit(form)`: called on submit; without it an inline note is shown.
 */
export default function ContactForm({ initialInterest = '', onSubmit, headingLevel = 'h1', idPrefix = 'contact' }) {
  const isProductInterest = PRODUCT_TITLES.includes(initialInterest);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    countryCode: '+91',
    phone: '',
    enquiryType: isProductInterest ? 'product' : 'service',
    interest: initialInterest,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const setEnquiryType = (type) => () => {
    setForm((prev) => (prev.enquiryType === type ? prev : { ...prev, enquiryType: type, interest: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (onSubmit) onSubmit(form);
    else setSubmitted(true);
  };

  const isService = form.enquiryType === 'service';
  const extraService =
    initialInterest && !isProductInterest && !SERVICES.includes(initialInterest) ? [initialInterest] : [];
  const interestOptions = isService ? [...extraService, ...SERVICES] : PRODUCT_TITLES;
  const activeCountry = COUNTRY_CODES.find((c) => c.code === form.countryCode) || COUNTRY_CODES[0];
  const Heading = headingLevel;
  const phoneLabelId = `${idPrefix}-phone-label`;

  return (
    <div className="contact-block">
      <header className="contact-head">
        <Heading>Let’s build together</Heading>
        <p>
          Have a project in mind or exploring a technology transformation? Reach out directly or send us a message to start the conversation.
        </p>
      </header>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-row">
            <Mail className="contact-icon" size={24} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <span>Email</span>
              <a href="mailto:sales@piraiinfo.com">sales@piraiinfo.com</a>
            </div>
          </div>
          <div className="contact-row">
            <Phone className="contact-icon" size={24} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <span>Mobile</span>
              <a href="tel:+917397629479">+91 7397 629 479</a>
            </div>
          </div>
          <div className="contact-row">
            <MapPin className="contact-icon" size={24} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <span>Address</span>
              <p>6, 32, Kamaraj Rd, Arumugam Nagar,<br />Mahalingapuram, Tamil Nadu 642002</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label className="field field-full">
            <span className="field-label">Full Name</span>
            <input value={form.fullName} onChange={update('fullName')} autoComplete="name" required />
          </label>

          <label className="field">
            <span className="field-label">Email</span>
            <input type="email" value={form.email} onChange={update('email')} autoComplete="email" required />
          </label>

          <div className="field">
            <span className="field-label" id={phoneLabelId}>Phone</span>
            <div className="phone-row">
              <div className="country-select">
                <span className="country-display" aria-hidden="true">
                  <span className="flag">{activeCountry.flag}</span>
                  {activeCountry.code}
                  <ChevronDown size={16} strokeWidth={1.75} />
                </span>
                <select value={form.countryCode} onChange={update('countryCode')} aria-label="Country code">
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>{`${c.flag} ${c.label} (${c.code})`}</option>
                  ))}
                </select>
              </div>
              <input
                type="tel"
                value={form.phone}
                onChange={update('phone')}
                autoComplete="tel-national"
                aria-labelledby={phoneLabelId}
                required
              />
            </div>
          </div>

          <div className="field-full enquiry-type" role="radiogroup" aria-label="Enquiry type">
            <label className="radio">
              <input type="radio" name={`${idPrefix}-enquiry-type`} checked={isService} onChange={setEnquiryType('service')} />
              <span className="radio-dot" aria-hidden="true" />
              Service Enquiry
            </label>
            <label className="radio">
              <input type="radio" name={`${idPrefix}-enquiry-type`} checked={!isService} onChange={setEnquiryType('product')} />
              <span className="radio-dot" aria-hidden="true" />
              Product Enquiry
            </label>
          </div>

          <label className="field field-full">
            <span className="field-label">{isService ? 'Service Required' : 'Product Required'}</span>
            <div className="select-wrap">
              <select
                value={form.interest}
                onChange={update('interest')}
                className={form.interest ? '' : 'is-placeholder'}
                required
              >
                <option value="" disabled>
                  {isService ? 'Select required service' : 'Select required product'}
                </option>
                {interestOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <ChevronDown className="select-chevron" size={18} strokeWidth={1.75} aria-hidden="true" />
            </div>
          </label>

          <label className="field field-full">
            <span className="field-label">Message</span>
            <textarea rows={4} value={form.message} onChange={update('message')} required />
          </label>

          <div className="field-full form-actions">
            <Button variant="type2" size="standard" showArrow={false} type="submit">
              Send Message
            </Button>
            {submitted && (
              <p className="form-note" role="status">Thanks — we’ll route this to the right team within one business day.</p>
            )}
          </div>
        </form>
      </div>

      <style>{`
        .contact-head { margin-bottom:48px; }
        .contact-head h1, .contact-head h2 { margin:0 0 20px; font-size:64px; line-height:72px; font-weight:500; letter-spacing:-0.03em; color:#0B0F19; }
        .contact-head p { margin:0; max-width:620px; color:#475569; font-size:16px; line-height:24px; }
        .contact-grid { display:grid; grid-template-columns:minmax(0, 393fr) minmax(0, 759fr); column-gap:48px; align-items:start; }

        .contact-info { display:flex; flex-direction:column; gap:32px; }
        .contact-row { display:flex; gap:24px; align-items:flex-start; }
        .contact-icon { width:24px; height:24px; color:var(--primary); flex-shrink:0; }
        .contact-row span { display:block; font-size:16px; line-height:22px; color:#475569; margin-bottom:8px; }
        .contact-row a, .contact-row p { margin:0; color:var(--heading); font-size:16px; line-height:22px; text-decoration:none; }
        .contact-row a:hover { color:var(--primary); }

        .contact-form { display:grid; grid-template-columns:1fr 1fr; column-gap:24px; row-gap:16px; }
        .contact-form .field { display:flex; flex-direction:column; gap:12px; min-width:0; }
        .contact-form .field-full { grid-column:1 / -1; }
        .field-label { font-size:16px; line-height:22px; color:#94A3B8; }
        .contact-form input:not([type="radio"]), .contact-form textarea, .contact-form select {
          width:100%; box-sizing:border-box; height:54px; border:1px solid #E2E8F0; border-radius:12px; padding:0 14px;
          font:inherit; font-size:16px; color:var(--heading); background:#fff; outline:none;
          transition:border-color .2s ease, box-shadow .2s ease;
        }
        .contact-form textarea { height:96px; min-height:96px; padding:14px; resize:vertical; line-height:24px; }
        .contact-form input:not([type="radio"]):focus, .contact-form textarea:focus, .contact-form select:focus {
          border-color:var(--primary); box-shadow:0 0 0 3px rgba(52, 136, 255, .12);
        }

        .phone-row { display:flex; gap:12px; }
        .phone-row > input { flex:1; min-width:0; }
        .country-select { position:relative; flex-shrink:0; width:104px; height:54px; }
        .country-display { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:10px; border:1px solid #E2E8F0; border-radius:12px; font-size:16px; color:var(--heading); pointer-events:none; background:#fff; transition:border-color .2s ease, box-shadow .2s ease; }
        .country-display .flag { font-size:18px; line-height:1; }
        .country-display svg { color:#64748B; }
        .country-select select { position:absolute; inset:0; opacity:0; cursor:pointer; }
        .country-select:focus-within .country-display { border-color:var(--primary); box-shadow:0 0 0 3px rgba(52, 136, 255, .12); }

        .enquiry-type { display:flex; flex-wrap:wrap; gap:56px; padding:22px 0 26px; }
        .radio { position:relative; display:inline-flex; align-items:center; gap:14px; font-size:16px; line-height:22px; color:var(--heading); cursor:pointer; }
        .radio input { position:absolute; opacity:0; width:1px; height:1px; }
        .radio-dot { width:20px; height:20px; border-radius:50%; border:1.5px solid #94A3B8; box-sizing:border-box; transition:border-color .2s ease, border-width .2s ease; }
        .radio input:checked + .radio-dot { border:6px solid var(--primary); }
        .radio input:focus-visible + .radio-dot { box-shadow:0 0 0 3px rgba(52, 136, 255, .2); }

        .select-wrap { position:relative; }
        .contact-form .select-wrap select { appearance:none; -webkit-appearance:none; padding-right:44px; cursor:pointer; }
        .contact-form .select-wrap select.is-placeholder { color:#94A3B8; }
        .select-chevron { position:absolute; right:16px; top:50%; transform:translateY(-50%); color:#64748B; pointer-events:none; }

        .form-actions { display:flex; flex-wrap:wrap; align-items:center; gap:16px; padding-top:8px; }
        .form-note { margin:0; color:var(--primary); font-size:14px; }

        @media (max-width:1100px){
          .contact-grid { column-gap:36px; }
          .contact-head h1, .contact-head h2 { font-size:52px; line-height:60px; }
        }
        @media (max-width:900px){
          .contact-grid { grid-template-columns:1fr; row-gap:40px; }
          .contact-head h1, .contact-head h2 { font-size:40px; line-height:48px; }
        }
        @media (max-width:560px){
          .contact-form { grid-template-columns:1fr; }
          .enquiry-type { gap:28px; padding:8px 0 12px; }
        }
      `}</style>
    </div>
  );
}
