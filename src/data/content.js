import {
  Video,
  Bell,
  DoorClosed,
  Fingerprint,
  Zap,
  LocateFixed,
  PhoneCall,
  Network,
  Wrench,
  UserCog,
  Medal,
  Tags,
  Zap as ZapLightning,
  ScanSearch,
  Globe2,
  Home,
  Building2,
  GraduationCap,
  Store,
  Warehouse,
  Factory,
  Tractor,
  Landmark,
  MessageSquare,
  MapPin,
  FileSignature,
  Wrench as Toolbox,
  ClipboardCheck,
  Headset,
  CalendarDays,
  FolderGit2,
  Users,
  ShieldCheck,
} from 'lucide-react'

// ---- Company / contact details (placeholders — update before launch) ----
export const COMPANY = {
  name: 'ZOCam',
  fullName: 'ZOCam Security Solutions',
  tagline: 'Security Solutions',
  phone: '+263 77 123 4567',
  phoneHref: 'tel:+263771234567',
  whatsapp: 'https://wa.me/263771234567',
  email: 'info@zocamsecurity.co.zw',
  emailHref: 'mailto:info@zocamsecurity.co.zw',
  location: 'Harare, Zimbabwe',
}

// ---- Navigation ----
export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Industries', href: '#industries' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

// ---- Custo-style category tiles (For Office / Houses / etc.) ----
export const CATEGORIES = [
  {
    title: 'For Offices',
    icon: Building2,
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'For Houses',
    icon: Home,
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'For Warehouses',
    icon: Warehouse,
    img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'For Retail',
    icon: Store,
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
  },
]

// ---- Trust stats (Custo shows 52+ / 3+ / 87+) ----
export const STATS = [
  { icon: CalendarDays, target: 15, suffix: '+', label: 'Years of Experience' },
  { icon: FolderGit2, target: 1200, suffix: '+', label: 'Projects Completed' },
  { icon: Users, target: 950, suffix: '+', label: 'Happy Clients' },
  { icon: Headset, target: null, display: '24/7', label: 'Support & Monitoring' },
  { icon: ShieldCheck, target: 30, suffix: '+', label: 'Certified Technicians' },
]

// ---- Services (9) ----
export const SERVICES = [
  {
    icon: Video,
    title: 'CCTV Camera Installation',
    desc: 'HD & 4K IP camera systems with remote viewing, night vision and smart analytics for total visibility, day and night.',
    img: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: Bell,
    title: 'Alarm Systems',
    desc: 'Intrusion detection alarms with instant mobile alerts and 24/7 monitoring for rapid response to any threat.',
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: DoorClosed,
    title: 'Access Control Systems',
    desc: 'Card, PIN and biometric access control to manage who enters your premises and when, with full audit trails.',
    img: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: Fingerprint,
    title: 'Biometric Attendance Systems',
    desc: 'Fingerprint and facial recognition attendance solutions to streamline staff clock-in and boost accountability.',
    img: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: Zap,
    title: 'Electric Fencing',
    desc: 'Perimeter electric fencing with energizers and alarm integration to deter and detect intruders on your boundary.',
    img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: LocateFixed,
    title: 'GPS Vehicle Tracking',
    desc: 'Real-time fleet and vehicle tracking with route history, geofencing and fuel monitoring for total asset control.',
    img: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: PhoneCall,
    title: 'Intercom Systems',
    desc: 'Audio and video intercom solutions for secure visitor management at gates, offices and residential entrances.',
    img: 'https://images.unsplash.com/photo-1585003179356-3e1c86f5bd25?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: Network,
    title: 'Network & Structured Cabling',
    desc: 'Reliable structured cabling and network infrastructure to keep your security and IT systems running smoothly.',
    img: 'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: Wrench,
    title: 'Security Maintenance & Support',
    desc: 'Scheduled servicing, remote diagnostics and rapid call-out support to keep every system performing at its best.',
    img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
  },
]

// ---- Why choose ZOCam (6) ----
export const WHY_US = [
  {
    icon: UserCog,
    title: 'Professional Installation',
    desc: 'Certified engineers install every system to manufacturer and industry standards.',
  },
  {
    icon: Medal,
    title: 'Quality Equipment',
    desc: "We source durable, trusted hardware built to perform in Zimbabwe's climate.",
  },
  {
    icon: Tags,
    title: 'Affordable Solutions',
    desc: 'Flexible packages designed to fit every budget without compromising security.',
  },
  {
    icon: ZapLightning,
    title: 'Rapid Response Support',
    desc: 'Our support team is on call to resolve issues quickly, minimizing downtime.',
  },
  {
    icon: ScanSearch,
    title: 'Custom Security Assessments',
    desc: 'Every project starts with a tailored risk assessment of your property.',
  },
  {
    icon: Globe2,
    title: 'Nationwide Service Coverage',
    desc: 'From Harare to Bulawayo and beyond, our teams cover clients across Zimbabwe.',
  },
]

// ---- Industries (8) ----
export const INDUSTRIES = [
  { icon: Home, label: 'Residential Homes' },
  { icon: Building2, label: 'Offices' },
  { icon: GraduationCap, label: 'Schools' },
  { icon: Store, label: 'Retail Stores' },
  { icon: Warehouse, label: 'Warehouses' },
  { icon: Factory, label: 'Factories' },
  { icon: Tractor, label: 'Farms' },
  { icon: Landmark, label: 'Government Institutions' },
]

// ---- Featured projects (4) ----
export const PROJECTS = [
  {
    tag: 'CCTV Installation',
    title: 'Corporate Office CCTV Rollout',
    desc: '32-camera 4K IP surveillance network with centralized monitoring for a Harare corporate park.',
    img: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=800&q=80',
  },
  {
    tag: 'Electric Fencing',
    title: 'Industrial Perimeter Electrification',
    desc: '1.4km energized perimeter fence with alarm integration for a manufacturing facility.',
    img: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80',
  },
  {
    tag: 'Access Control',
    title: 'Biometric Access for School Campus',
    desc: 'Fingerprint access control across 6 entry points, integrated with attendance tracking.',
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80',
  },
  {
    tag: 'Monitoring Setup',
    title: '24/7 Monitoring Control Room',
    desc: 'Dedicated control room build-out with multi-screen video wall for a retail chain client.',
    img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80',
  },
]

// ---- Process (6) ----
export const PROCESS = [
  { icon: MessageSquare, num: '01', title: 'Consultation', desc: 'We discuss your security needs, concerns and budget to understand your goals.' },
  { icon: MapPin, num: '02', title: 'Site Assessment', desc: 'Our technicians survey your property to identify vulnerabilities and coverage needs.' },
  { icon: FileSignature, num: '03', title: 'Security Proposal', desc: 'We provide a detailed, transparent proposal with equipment options and pricing.' },
  { icon: Toolbox, num: '04', title: 'Installation', desc: 'Our certified team installs your system with minimal disruption to your operations.' },
  { icon: ClipboardCheck, num: '05', title: 'Testing & Training', desc: 'We test every component thoroughly and train your team on how to use the system.' },
  { icon: Headset, num: '06', title: 'Ongoing Support', desc: 'Enjoy peace of mind with maintenance plans and 24/7 technical support.' },
]

// ---- Testimonials (4) ----
export const TESTIMONIALS = [
  {
    rating: 5,
    quote:
      'ZOCam installed CCTV across our entire warehouse complex. The team was professional, and the footage quality is excellent. Highly recommended!',
    initials: 'TM',
    name: 'Tendai Moyo',
    role: 'Operations Manager, Harare',
  },
  {
    rating: 5,
    quote:
      "Our school now has biometric access control at every gate. Parents and staff feel much safer, and ZOCam's support has been outstanding.",
    initials: 'RC',
    name: 'Rutendo Chikwanha',
    role: 'School Administrator, Bulawayo',
  },
  {
    rating: 5,
    quote:
      "The electric fence installation on our farm has drastically reduced break-ins. ZOCam's technicians were fast, tidy and knowledgeable.",
    initials: 'JN',
    name: 'John Ndlovu',
    role: 'Farm Owner, Mashonaland',
  },
  {
    rating: 4.5,
    quote:
      'GPS tracking on our delivery fleet has saved us thousands in fuel costs and improved accountability. Excellent service from start to finish.',
    initials: 'SM',
    name: 'Simbarashe Mutasa',
    role: 'Logistics Director, Harare',
  },
]

// ---- Service options for the contact form ----
export const SERVICE_OPTIONS = [
  'CCTV Camera Installation',
  'Alarm Systems',
  'Access Control Systems',
  'Biometric Attendance Systems',
  'Electric Fencing',
  'GPS Vehicle Tracking',
  'Intercom Systems',
  'Network & Structured Cabling',
  'Security Maintenance & Support',
  'Other / Not Sure',
]
