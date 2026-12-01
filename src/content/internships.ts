/**
 * Content for the /internships page (Training & Internships).
 * Only facts supplied by GreyNod Labs. Fees, batch dates and eligibility details are deliberately not
 * published here: visitors are directed to the team instead.
 */
import { SITE } from './site';

export const INTERNSHIP_ROUTE = '/internships';

export const PROGRAMME_ENQUIRY = {
  internship: {
    whatsappMessage:
      'Hello GreyNod Labs, I am interested in your Cybersecurity Internship Programme. Please share more information about eligibility, upcoming batches and the application process.',
    emailSubject: 'Cybersecurity Internship Enquiry',
  },
  training: {
    whatsappMessage:
      'Hello GreyNod Labs, I am interested in your Cybersecurity Training Programme. Please share more information about the course, fees, upcoming batches and registration process.',
    emailSubject: 'Cybersecurity Training Enquiry',
  },
} as const;

export type ProgrammeKey = keyof typeof PROGRAMME_ENQUIRY;

/** Official WhatsApp number from SITE, with a correctly URL-encoded pre-filled message. */
export const whatsappLink = (key: ProgrammeKey) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(PROGRAMME_ENQUIRY[key].whatsappMessage)}`;

/** Official email address with a programme-specific, URL-encoded subject. */
export const emailLink = (key: ProgrammeKey) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(PROGRAMME_ENQUIRY[key].emailSubject)}`;

export const PROGRAMMES = [
  {
    key: 'internship',
    label: 'Free Internship',
    title: 'Cybersecurity Internship',
    description:
      'Gain practical exposure to cybersecurity concepts, security tools and vulnerability assessment through a short-term internship programme designed for students and aspiring cybersecurity professionals.',
    details: [
      { term: 'Duration', value: '10–20 days' },
      { term: 'Delivery', value: 'Hybrid' },
      { term: 'Programme fee', value: 'Free' },
      { term: 'Stipend', value: 'Non-stipendiary' },
      { term: 'Certificate', value: 'Upon successful completion' },
    ],
  },
  {
    key: 'training',
    label: 'Professional Training Programme',
    title: 'Cybersecurity Training',
    description:
      'Develop in-depth cybersecurity knowledge through structured technical training, practical labs and security-focused exercises designed to strengthen your technical and professional skills.',
    details: [
      { term: 'Duration', value: '3–4 months' },
      { term: 'Delivery', value: 'Hybrid' },
      { term: 'Programme type', value: 'Fee-based' },
      { term: 'Course fees', value: 'Contact our team' },
      { term: 'Certificate', value: 'Upon successful completion' },
    ],
  },
] as const;

export const LEARNING_AREAS = [
  { title: 'Cybersecurity Fundamentals', icon: 'ShieldCheck' },
  { title: 'Networking Fundamentals', icon: 'Network' },
  { title: 'Linux Fundamentals', icon: 'Terminal' },
  { title: 'Ethical Hacking', icon: 'Bug' },
  { title: 'Web Application Security', icon: 'Globe' },
  { title: 'Vulnerability Assessment', icon: 'ScanSearch' },
  { title: 'Penetration Testing', icon: 'Crosshair' },
  { title: 'OWASP Top 10', icon: 'ListChecks' },
  { title: 'Security Tools & Techniques', icon: 'Wrench' },
  { title: 'Security Reporting & Documentation', icon: 'FileText' },
] as const;

export const LEARNING_NOTE =
  'Programme coverage varies depending on the selected programme, duration and learning objectives. All practical security activities are conducted within authorised learning and testing environments.';

export const WHY_US = [
  { title: 'Hands-on Learning', text: 'Develop practical skills through technical exercises and security-focused assignments.', icon: 'Hammer' },
  { title: 'Technical Mentorship', text: 'Receive guidance from cybersecurity professionals throughout your learning experience.', icon: 'Users' },
  { title: 'Industry Exposure', text: 'Gain exposure to professional security methodologies, tools and technical workflows.', icon: 'Briefcase' },
  { title: 'Hybrid Learning', text: 'Benefit from a combination of online and in-person learning activities.', icon: 'Laptop' },
  { title: 'Responsible Security', text: 'Learn with an emphasis on ethical, responsible and authorised cybersecurity practices.', icon: 'Scale' },
  { title: 'Career Development', text: 'Strengthen your technical knowledge, problem-solving abilities and professional skills.', icon: 'TrendingUp' },
] as const;

export const ELIGIBLE_APPLICANTS = [
  'Undergraduate and postgraduate students.',
  'Engineering and computer science students.',
  'BCA, MCA and related technology students.',
  'Diploma students.',
  'Recent graduates.',
  'Individuals interested in pursuing cybersecurity.',
] as const;

export const APPLICATION_STEPS = [
  {
    step: '01',
    title: 'Choose Your Programme',
    text: 'Select the cybersecurity internship or professional cybersecurity training programme based on your learning objectives.',
  },
  {
    step: '02',
    title: 'Contact Our Team',
    text: 'Connect with us to learn more about programme availability, eligibility, schedules and registration requirements.',
  },
  {
    step: '03',
    title: 'Application & Review',
    text: 'Submit the required information and complete the applicable registration or selection process.',
  },
  {
    step: '04',
    title: 'Confirmation & Onboarding',
    text: 'Receive programme confirmation, joining instructions and relevant learning information from our team.',
  },
] as const;

export const INTERNSHIP_FAQS = [
  { q: 'Is the cybersecurity internship free?', a: 'Yes. GreyNod Labs offers cybersecurity internships without a programme fee.' },
  { q: 'Will interns receive a stipend?', a: 'No. The cybersecurity internship is a non-stipendiary programme.' },
  { q: 'How long is the cybersecurity internship?', a: 'The internship duration ranges from 10 to 20 days, depending on the programme structure.' },
  { q: 'How long is the cybersecurity training programme?', a: 'The professional cybersecurity training programme runs for approximately 3–4 months.' },
  { q: 'Are the programmes conducted online or offline?', a: 'Both programmes follow a hybrid delivery model, combining online and in-person learning activities.' },
  { q: 'What is the cybersecurity training course fee?', a: 'Please contact our team for detailed course fees, programme information and registration requirements.' },
  {
    q: 'Will I receive a certificate?',
    a: 'Yes. Participants who successfully complete their respective training or internship programme and fulfil the applicable completion requirements will receive a certificate from GreyNod Labs.',
  },
  {
    q: 'Do I need previous cybersecurity experience?',
    a: 'Eligibility and prerequisites may vary depending on the selected programme. Contact our team for guidance on the programme most suitable for your experience and learning objectives.',
  },
  { q: 'When does the next batch start?', a: 'Please contact our team for upcoming batch schedules, programme availability and registration details.' },
  { q: 'How can I apply?', a: 'Contact GreyNod Labs through our official WhatsApp, email or website contact page for application and registration information.' },
  {
    q: 'Does completing a programme guarantee employment?',
    a: 'No. Our programmes are designed to develop practical knowledge, technical skills and professional experience. Completion does not guarantee employment or placement.',
  },
] as const;
