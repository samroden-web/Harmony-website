'use client';

import { useRef, useState } from 'react';

// Email-based form (adopted from Nusrat and Lyndsay's version, Dec 2026).
// Nothing is sent to or stored by the website: on submit the visitor's own
// email app opens with their answers filled in, addressed to `to`. This keeps
// to the rule that the site has no form posting to nowhere, and keeps child
// information in email, where it already goes.
//
// Fields: { name, label, type: text|email|tel|number|date|textarea|select|radio|checks,
//           required, options, hint, half }
// Sections: [{ title, intro, fields }]

const val = (form, f) => {
  if (f.type === 'radio') return form.querySelector(`[name="${f.name}"]:checked`)?.value || '';
  if (f.type === 'checks')
    return [...form.querySelectorAll(`[name="${f.name}"]:checked`)].map((x) => x.value).join(', ');
  return (form.elements[f.name]?.value || '').trim();
};

export default function MailForm({ to, subject, prefix, sections, consent, note, doneText, submitLabel = 'Send' }) {
  const formRef = useRef(null);
  const [errors, setErrors] = useState([]);
  const [done, setDone] = useState(null);
  const [copied, setCopied] = useState(false);

  const allFields = sections.flatMap((s) => s.fields);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    const errs = allFields.filter((f) => f.required && !val(form, f)).map((f) => f);
    if (consent && !form.elements.consent.checked) errs.push({ name: 'consent', label: 'Please confirm the statement at the end' });
    form.querySelectorAll('[name="ref_email"],[name="c_email"],[name="cv_email"]').forEach((el) => {
      if (el.value && !el.checkValidity()) errs.push({ name: el.name, label: 'Enter a valid email address' });
    });
    setErrors(errs);
    if (errs.length) {
      requestAnimationFrame(() => form.querySelector('.mf-errors')?.focus());
      return;
    }
    const ref = `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const lines = [`Reference: ${ref}`, ''];
    for (const s of sections) {
      lines.push(s.title.toUpperCase());
      for (const f of s.fields) {
        const v = val(form, f);
        if (v) lines.push(`${f.label}: ${v}`);
      }
      lines.push('');
    }
    const text = lines.join('\n');
    const subj = `${subject} ${ref}`;
    const url = `mailto:${to}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(text)}`;
    const a = document.createElement('a');
    a.href = url;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setDone({ ref, full: `To: ${to}\nSubject: ${subj}\n\n${text}` });
  };

  if (done) {
    return (
      <div className="mf-done" role="status" tabIndex={-1}>
        <h3>Your email is ready to send</h3>
        <p>{doneText}</p>
        <p>
          Your reference: <strong>{done.ref}</strong>
        </p>
        <p className="small">
          Your email app should have opened with everything filled in. Please check it and press send. If it did not open,
          copy the details below and email them to <a href={`mailto:${to}`}>{to}</a>.
        </p>
        <label className="mf-label" htmlFor="mf-copytext">
          Your details
        </label>
        <textarea id="mf-copytext" className="mf-input mf-copytext" readOnly value={done.full} rows={8} />
        <p className="mf-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              navigator.clipboard?.writeText(done.full).then(() => setCopied(true), () => {});
            }}
          >
            {copied ? 'Copied' : 'Copy details'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => { setDone(null); setCopied(false); }}>
            Back to the form
          </button>
        </p>
      </div>
    );
  }

  const errFor = (n) => errors.find((e) => e.name === n);

  return (
    <form ref={formRef} className="mf" noValidate onSubmit={onSubmit}>
      {errors.length > 0 && (
        <div className="mf-errors" role="alert" tabIndex={-1}>
          <h3>Please check the form</h3>
          <ul>
            {errors.map((e) => (
              <li key={e.name}>
                <a href={`#mf-${e.name}`}>{e.label}{e.label.startsWith('Please') || e.label.startsWith('Enter') ? '' : ' is required'}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {note && <p className="mf-note">{note}</p>}
      {sections.map((s) => (
        <fieldset key={s.title} className="mf-section">
          <legend>{s.title}</legend>
          {s.intro && <p className="mf-intro">{s.intro}</p>}
          <div className="mf-grid">
            {s.fields.map((f) => {
              const id = `mf-${f.name}`;
              const bad = !!errFor(f.name);
              const common = { id, name: f.name, 'aria-invalid': bad || undefined, 'aria-describedby': f.hint ? `${id}-hint` : undefined };
              const label = (
                <>
                  {f.label}
                  {f.required && <span aria-hidden="true"> *</span>}
                  {f.required && <span className="visually-hidden"> (required)</span>}
                </>
              );
              if (f.type === 'radio' || f.type === 'checks') {
                return (
                  <fieldset key={f.name} className="mf-field mf-full mf-choices" id={id}>
                    <legend className="mf-label">{label}</legend>
                    {f.hint && <p className="mf-hint" id={`${id}-hint`}>{f.hint}</p>}
                    <div className="mf-options">
                      {f.options.map((o) => (
                        <label key={o} className="mf-option">
                          <input type={f.type === 'radio' ? 'radio' : 'checkbox'} name={f.name} value={o} /> {o}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                );
              }
              return (
                <div key={f.name} className={`mf-field${f.half ? '' : ' mf-full'}`}>
                  <label className="mf-label" htmlFor={id}>
                    {label}
                  </label>
                  {f.hint && <p className="mf-hint" id={`${id}-hint`}>{f.hint}</p>}
                  {f.type === 'textarea' ? (
                    <textarea className="mf-input" rows={f.rows || 4} {...common} />
                  ) : f.type === 'select' ? (
                    <select className="mf-input" defaultValue="" {...common}>
                      <option value="">Please choose</option>
                      {f.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : (
                    <input className="mf-input" type={f.type || 'text'} autoComplete={f.autoComplete} {...common} />
                  )}
                </div>
              );
            })}
          </div>
        </fieldset>
      ))}
      {consent && (
        <label className="mf-option mf-consent" id="mf-consent">
          <input type="checkbox" name="consent" aria-invalid={!!errFor('consent') || undefined} /> {consent}
        </label>
      )}
      <p className="mf-actions">
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
      </p>
      <p className="small">
        How this sends: when you press {submitLabel.toLowerCase()}, your own email app opens with your answers ready to go to{' '}
        {to}. Nothing is sent until you send that email.
      </p>
    </form>
  );
}
