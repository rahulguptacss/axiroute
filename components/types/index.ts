import data from '../data/data.json';

export interface LinkType {
  name: string;
  href: string;
  icon?: string;
}

export interface TopBarData {
  address?: string;
  hours?: string;
  phone?: string;
  phone_href?: string;
  email?: string;
  email_href?: string;
}

export interface HeaderData {
  logo_text: string;
  logo: string;
  top_bar?: TopBarData;
  links: LinkType[];
  button_text: string;
  button_href: string;
  phone: string;
  phone_href: string;
  menu_toggle_aria?: string;
}

export interface FooterLogisticsFeature {
  title: string;
  description: string;
  tag?: string;
  icon: string;
}

export interface FooterNewsletter {
  title: string;
  subtitle: string;
  placeholder: string;
  button_text: string;
}

export interface FooterData {
  logo_text: string;
  logo: string;
  description: string;
  telematics_badge?: string;
  address: string;
  phone: string;
  phone_href: string;
  email: string;
  email_href: string;
  hours?: string;
  quick_links_title: string;
  contact_title?: string;
  compliance_title?: string;
  links: LinkType[];
  support_title?: string;
  support_links?: LinkType[];
  socials: LinkType[];
  copyright: string;
  powered_by?: LinkType;
  features_strip?: FooterLogisticsFeature[];
  newsletter?: FooterNewsletter;
  certifications?: string[];
}

export interface BackToTopData {
  aria_label: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroSectionData {
  id: string;
  eyebrow: string;
  title_start: string;
  title_highlight: string;
  title_end?: string;
  description: string;
  primary_button_text: string;
  primary_button_href: string;
  secondary_button_text: string;
  secondary_button_href: string;
  hotline?: string;
  hotline_label?: string;
  image: string;
  stats?: HeroStat[];
}

export interface AboutSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  description: string;
  checklist: string[];
  action_button_text: string;
  action_button_href: string;
  stat_badge?: {
    number: string;
    label: string;
  };
  image_primary: string;
  image_secondary: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
  tag: string;
  image: string;
  highlights: string[];
  link_text: string;
  link_href: string;
}

export interface ServicesSliderConfig {
  prev_aria: string;
  next_aria: string;
  interval_ms: number;
}

export interface ServicesSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  button_text: string;
  button_href: string;
  cta_title: string;
  cta_subtitle: string;
  slider?: ServicesSliderConfig;
  items: ServiceItem[];
}

export interface WhyChooseFeature {
  icon: string;
  title: string;
  description: string;
}

export interface WhyChooseUsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  image: string;
  badge_title: string;
  badge_highlight: string;
  badge_description: string;
  features: WhyChooseFeature[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  experience?: string;
}

export interface TeamSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  members: TeamMember[];
}

export interface ProcessStep {
  step: string;
  icon: string;
  title: string;
  description: string;
  tag?: string;
}

export interface ProcessSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  steps: ProcessStep[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatar: string;
}

export interface TestimonialsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  prev_aria?: string;
  next_aria?: string;
  items: TestimonialItem[];
}

export interface ContactFreightMode {
  id: string;
  label: string;
  icon: string;
}

export interface ContactForm {
  badge?: string;
  sla_badge?: string;
  title: string;
  subtitle?: string;
  modes?: ContactFreightMode[];
  first_name_placeholder: string;
  last_name_placeholder: string;
  phone_placeholder: string;
  email_placeholder: string;
  origin_placeholder?: string;
  destination_placeholder?: string;
  service_placeholder: string;
  message_placeholder: string;
  submit_button: string;
  success_title?: string;
  success_message: string;
  service_options: string[];
}

export interface ContactInfo {
  phone: string;
  phone_href: string;
  phone_title: string;
  email: string;
  email_href: string;
  email_title: string;
  address: string;
  address_title: string;
  hours?: string;
  badges?: Array<{
    label: string;
    text: string;
  }>;
}

export interface ContactSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  form: ContactForm;
  info: ContactInfo;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  items: FaqItem[];
}

export const siteJson = data;
export const common = data.common;
export const template = (data.categories.Logistics?.templateComponents['template-1'] ||
  (data.categories as any)[Object.keys(data.categories)[0]]?.templateComponents['template-1']);
export const pages = template.pages;
export const sections = template.sections;
