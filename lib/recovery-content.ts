/** Facts repeated on the sauna, ice bath and contrast pages. Source: clinic SOP and lib/contrast-therapy/protocol.ts. */

export const PHOTOS = {
  both: '/images/ice-bath-mumbai/sauna-and-ice-bath-mumbai.webp',
  iceBathHero: '/images/ice-bath-mumbai/ice-bath-mumbai-hero.webp',
  iceBathSession: '/images/ice-bath-mumbai/ice-bath-session-mumbai.webp',
  iceBathTub: '/images/ice-bath-mumbai/cold-plunge-tub-mumbai.webp',
  sauna: '/images/infrared-sauna-mumbai/red-light-sauna-session-mumbai.webp',
  saunaHero: '/images/infrared-sauna-mumbai/infrared-sauna-mumbai-hero.webp',
  saunaPrivate: '/images/infrared-sauna-mumbai/private-infrared-sauna-mumbai.webp',
  lowerParelIceBath: '/images/contrast-therapy-lower-parel/ice-bath-lower-parel.webp',
  dadarIceBath: '/images/contrast-therapy-dadar/ice-bath-dadar.webp',
  dadarGuided: '/images/contrast-therapy-dadar/guided-ice-bath-dadar.webp',
  dadarRoom: '/images/contrast-therapy-dadar/sauna-and-ice-bath-room-dadar.webp',
  room: '/images/R3BOOT_CONTRAST_THERAPY_IMAGE.webp',
} as const

export const OFFERS = {
  sauna: { name: 'Infrared sauna only, 15 minutes', price: 1500 },
  iceBath: { name: 'Ice bath only, 15 minutes', price: 1500 },
  half: { name: 'Sauna and ice bath, 30 minutes', price: 2500 },
  full: { name: 'Sauna and ice bath, 60 minutes', price: 3500 },
} as const

export const TELL_US_FIRST = [
  'Heart conditions or high blood pressure that is not under control',
  "Raynaud's or a known intolerance to cold",
  'Severe circulation or nerve disorders',
  'Open wounds, skin infection, fever or any acute illness',
  'Pregnancy',
]

/** Options in the hero booking form. The chosen text is what the clinic reads in the email. */
export const SESSION_OPTIONS = {
  'ice-bath': 'Ice bath 15 min',
  sauna: 'Sauna 15 min',
  half: 'Sauna + ice 30 min',
  full: 'Sauna + ice 60 min',
  unsure: 'Not sure, help me choose',
} as const

export type SessionId = Exclude<keyof typeof SESSION_OPTIONS, 'unsure'>
export type ClinicName = 'Dadar' | 'Lower Parel'
