// Form definitions for the email-based forms (components/MailForm.jsx), taken
// from Nusrat and Lyndsay's version (Dec 2026). Response times are theirs:
// referrals one working day, messages two, CVs five.
import { HOMES } from './homes.js';
import { ROLES } from './vacancies.js';
import { CONTACT } from './site.js';

const homeOption = (h) => `${h.name} (${h.town}${h.solo && h.places === 1 ? ', solo' : ''}${h.service === 'supported-accommodation' ? ', 16+' : ''})`;

export const REFERRAL_FORM = {
  subject: 'Placement referral',
  prefix: 'REF',
  submitLabel: 'Send referral',
  note: 'Please use initials and your own case reference, not the child’s full name. Please don’t attach reports: once we have spoken, we will arrange a secure way to share the referral pack.',
  consent:
    'I confirm I have authority to make this referral, and that Harmony may contact me about it. Referral information is handled in line with UK GDPR and our privacy notice.',
  doneText:
    `Once you send the email, our referrals team will contact you within one working day to talk about matching and next steps. If it is urgent, please call ${CONTACT.referrals.phone}.`,
  sections: [
    {
      title: 'About you',
      intro: 'The person making the referral.',
      fields: [
        { name: 'ref_name', label: 'Your full name', required: true, half: true, autoComplete: 'name' },
        { name: 'ref_role', label: 'Job title', required: true, half: true, hint: 'For example, Social Worker or Placement Officer' },
        {
          name: 'ref_la',
          label: 'Local authority',
          type: 'select',
          required: true,
          half: true,
          options: [
            'Staffordshire County Council',
            'Stoke-on-Trent City Council',
            'Birmingham City Council',
            'City of Wolverhampton Council',
            'Walsall Council',
            'Sandwell Council',
            'Dudley Council',
            'Shropshire Council',
            'Telford and Wrekin Council',
            'Derbyshire County Council',
            'Cheshire East Council',
            'Other (please state)',
          ],
        },
        { name: 'ref_la_other', label: 'Local authority (if other)', half: true },
        { name: 'ref_email', label: 'Work email', type: 'email', required: true, half: true, hint: 'We reply to secure, authority email addresses only', autoComplete: 'email' },
        { name: 'ref_phone', label: 'Phone', type: 'tel', required: true, half: true, autoComplete: 'tel' },
        { name: 'ref_team', label: 'Team or service', half: true },
      ],
    },
    {
      title: 'About the child or young person',
      intro: 'Initials and your own reference only. We will ask for full details securely once we have talked.',
      fields: [
        { name: 'yp_initials', label: 'Initials', required: true, half: true },
        { name: 'yp_ref', label: 'Your case reference', required: true, half: true },
        { name: 'yp_age', label: 'Age', type: 'number', required: true, half: true },
        { name: 'yp_gender', label: 'Gender', type: 'select', half: true, options: ['Female', 'Male', 'Other', 'Prefer not to say'] },
        {
          name: 'yp_legal',
          label: 'Legal status',
          type: 'select',
          required: true,
          half: true,
          options: ['Section 20', 'Section 31 (interim care order)', 'Section 31 (full care order)', 'Placement order', 'Remanded', 'Care leaver', 'Other'],
        },
        {
          name: 'yp_current',
          label: 'Current placement',
          type: 'select',
          half: true,
          options: ['Foster care', 'Residential children’s home', 'Secure children’s home', 'Hospital', 'Family or kinship', 'Supported accommodation', 'Other'],
        },
        { name: 'yp_dol', label: 'Deprivation of Liberty order in place or applied for?', type: 'radio', options: ['No', 'Yes', 'Being considered'] },
      ],
    },
    {
      title: 'Needs and risks',
      intro: 'A short summary is enough at this stage.',
      fields: [
        { name: 'needs', label: 'Summary of needs', type: 'textarea', required: true, hint: 'Background, emotional and behavioural needs, health, learning needs' },
        {
          name: 'risks',
          label: 'Main risks',
          type: 'checks',
          options: ['Going missing', 'Self-harm', 'Child sexual or criminal exploitation', 'Aggression towards others', 'Substance misuse', 'Absconding from education', 'Online risk', 'None known'],
        },
        {
          name: 'education',
          label: 'Education',
          type: 'select',
          half: true,
          options: ['In full-time school', 'Part-time timetable', 'Alternative provision', 'Not currently in education', 'College or training', 'EHCP in place'],
        },
        { name: 'family', label: 'Family time arrangements', half: true, hint: 'Who, how often, supervised?' },
      ],
    },
    {
      title: 'Placement needed',
      fields: [
        {
          name: 'ptype',
          label: 'Type of placement',
          type: 'radio',
          required: true,
          options: ['Children’s home (shared, up to 3)', 'Solo home (1 young person)', 'Supported accommodation (16 to 17)', 'Not sure, please advise'],
        },
        { name: 'phome', label: 'Preferred home', type: 'select', half: true, options: [...HOMES.map(homeOption), 'No preference'] },
        { name: 'pstart', label: 'Ideal start date', type: 'date', half: true },
        {
          name: 'plength',
          label: 'Expected length',
          type: 'select',
          half: true,
          options: ['Short term', 'Medium term (6 to 18 months)', 'Long term', 'Until 18', 'Not yet known'],
        },
        { name: 'extra', label: 'Anything else we should know?', type: 'textarea' },
      ],
    },
  ],
};

export const CONTACT_FORM = {
  subject: 'Website enquiry',
  prefix: 'MSG',
  submitLabel: 'Send message',
  consent: 'I’m happy for Harmony to contact me about my message.',
  doneText: 'Once you send the email, we will get back to you within two working days.',
  sections: [
    {
      title: 'Your message',
      fields: [
        { name: 'c_name', label: 'Your name', required: true, half: true, autoComplete: 'name' },
        { name: 'c_email', label: 'Email', type: 'email', required: true, half: true, autoComplete: 'email' },
        { name: 'c_phone', label: 'Phone', type: 'tel', half: true, autoComplete: 'tel' },
        {
          name: 'c_topic',
          label: 'What is it about?',
          type: 'select',
          required: true,
          half: true,
          options: ['A placement or referral', 'Working for Harmony', 'A young person in our care', 'Something else'],
        },
        { name: 'c_msg', label: 'Your message', type: 'textarea', required: true, rows: 6 },
      ],
    },
  ],
};

// The team's CV form had a file field, but an email link cannot carry an
// attachment, so the visitor attaches their CV in their own email instead.
export const CV_FORM = {
  subject: 'CV',
  prefix: 'CV',
  submitLabel: 'Open my email',
  consent: 'I’m happy for Harmony to keep my CV and contact me about this role.',
  doneText: 'Attach your CV to the email that has opened, press send, and we will be in touch within five working days.',
  sections: [
    {
      title: 'Your details',
      fields: [
        { name: 'cv_role', label: 'Role', type: 'select', required: true, options: ROLES.map((r) => r.title) },
        { name: 'cv_name', label: 'Full name', required: true, half: true, autoComplete: 'name' },
        { name: 'cv_phone', label: 'Phone', type: 'tel', required: true, half: true, autoComplete: 'tel' },
        { name: 'cv_email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
        { name: 'cv_rtw', label: 'Right to work in the UK?', type: 'radio', required: true, options: ['Yes', 'No'] },
        { name: 'cv_drive', label: 'Driving licence?', type: 'radio', options: ['Yes', 'No'] },
        { name: 'cv_msg', label: 'A few words about you (optional)', type: 'textarea' },
      ],
    },
  ],
};
