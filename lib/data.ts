export type School = {
  id: string
  name: string
  location: string
  image: string
  delivered: string
  story: string
}

export const schools: School[] = [
  {
    id: 'kawangware',
    name: 'Kawangware Primary School',
    location: 'Kawangware, Nairobi',
    image: '/school-kawangware.png',
    delivered: 'sanitary packs and meals',
    story:
      'Keeping  girls in class every day of the month.  since our sanitary care program began.',
  },
  {
    id: 'kibera',
    name: 'Kibera Community Learning Center',
    location: 'Kibera, Nairobi',
    image: '/school-kibera.png',
    delivered: 'meals and mentorship hours',
    story:
      'Eliminating food insecurity for children so they can focus on learning, not hunger. Daily lunches now reach every classroom.',
  },
  {
    id: 'mathare',
    name: 'Mathare Hope Academy',
    location: 'Mathare, Nairobi',
    image: '/school-mathare.png',
    delivered: 'school kits and widow scholarships',
    story:
      'Equipping students with books and uniforms while empowering widowed mothers through skills training to sustain their families.',
  },
]

export const allocationOptions = [
  { value: 'general', label: 'General Fund (Where needed most)' },
  { value: 'kawangware', label: 'Kawangware Primary School' },
  { value: 'kibera', label: 'Kibera Learning Center' },
  { value: 'mathare', label: 'Mathare Hope Academy' },
]

export const pillars = [
  {
    title: 'Support & Empowerment',
    description:
      'Walking alongside widows and vulnerable families with skills training, micro-grants, and dignity-restoring support.',
    icon: 'HeartHandshake',
  },
  {
    title: 'Sanitary Care',
    description:
      'Providing reusable sanitary packs so girls never have to miss school because of their period.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Feeding Program',
    description:
      'Serving warm, nutritious meals daily so no child has to learn on an empty stomach.',
    icon: 'Utensils',
  },
  {
    title: 'Education & Mentorship',
    description:
      'Funding scholarships, school kits, and one-on-one mentorship to unlock every child’s potential.',
    icon: 'GraduationCap',
  },
  {
    title: 'Inspirational Teachings',
    description:
      'Nurturing hope, faith, and resilience through community gatherings and encouragement.',
    icon: 'Sparkles',
  },
]

export const coreValues = [
  'Compassion',
  'Integrity',
  'Dignity',
  'Transparency',
  'Empowerment',
  'Community',
]
