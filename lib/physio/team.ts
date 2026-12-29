import type { TeamMember } from '@/app/services-demo/contrast-therapy/TeamSectionDemo'

/** Each physiotherapist with the clinic they work from. Source: lib/team/members/clinical.ts. */
const hiral: TeamMember = {
  name: 'Dr. Hiral Parikh',
  role: 'Senior Physiotherapist, Lower Parel',
  credentials: 'BPT, Padmashree Dr. D.Y. Patil College of Physiotherapy',
  experience: '17 years, 11 of them in Canada',
  description:
    'Treats sports and musculoskeletal injuries, spinal nerve pain and post-surgery rehab at our Lower Parel clinic.',
  image: '/images/trainer2/Trainers/Hiral_parikh.webp',
  profileSlug: 'hiral-parikh',
}

const vaishali: TeamMember = {
  name: 'Dr. Vaishali Rauniyar',
  role: 'Senior Physiotherapist, Dadar',
  credentials: 'Certified in manual therapy, dry needling and aquatic rehab',
  experience: '4 years of practice',
  description:
    'Focused on sports and musculoskeletal rehab at our Dadar clinic, including water-based rehab on the aqua treadmill.',
  image: '/images/trainer2/Trainers/Vaishali_rawat.webp',
  profileSlug: 'vaishali-vijay-rauniyar',
}

/** City page: one team, no clinic split. Rutvi's qualifications are not on file yet, so only her role is shown. */
export const allPhysioTeam: TeamMember[] = [
  { ...hiral, role: 'Senior Physiotherapist', experience: '17 years', description: 'Sports injuries, spinal nerve pain, post-surgery rehab, vertigo and concussion. Practised in Canada for 11 years.' },
  { ...vaishali, role: 'Senior Physiotherapist', experience: '4 years', description: 'Sports and joint rehab. Certified in manual therapy, dry needling and aquatic therapy.' },
  {
    name: 'Rutvi Shah',
    role: 'Physiotherapist',
    description: 'One-to-one physiotherapy sessions that start with a full assessment.',
    image: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1798583561/Rutvi_shah_image_yfyiej.webp',
  },
]

/** Dadar page: local lead first. Dr. Hiral stays labelled, because she works from Lower Parel. */
export const dadarPhysioTeam: TeamMember[] = [
  allPhysioTeam[1],
  allPhysioTeam[2],
  { ...allPhysioTeam[0], role: 'Senior Physiotherapist, Lower Parel' },
]

/** Lower Parel page: same idea, with Dr. Vaishali labelled as Dadar. */
export const lowerParelPhysioTeam: TeamMember[] = [
  allPhysioTeam[0],
  allPhysioTeam[2],
  { ...allPhysioTeam[1], role: 'Senior Physiotherapist, Dadar' },
]
