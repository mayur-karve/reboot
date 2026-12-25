import { LOWER_PAREL_ALTERNATE_NAMES } from '@/lib/brand'

const SITE_URL = 'https://www.r3boot.in'

export default function LowerParelBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'PhysicalTherapist', 'HealthClub'],
    '@id': `${SITE_URL}/#organization-lower-parel`,
    name: 'R3BOOT Lower Parel - Integrated Recovery Centre',
    legalName: 'R3boot Activelife Pvt Ltd',
    alternateName: LOWER_PAREL_ALTERNATE_NAMES,
    url: SITE_URL,
    logo: 'https://res.cloudinary.com/dj7bot2uc/image/upload/v1773062628/R3boot_Logo_za7ymb.png',
    description: 'R3boot Lower Parel. Clinical physiotherapy, contrast therapy (ice bath + infrared sauna), sports massage, Pilates, and counselling in Lower Parel, Mumbai.',
    telephone: '+919702368612',
    email: 'info.r3boot@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Lodha Signet, A-303, Senapati Bapat Marg, Prabhadevi West',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400013',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 19.0031784,
      longitude: 72.8293508,
    },
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, UPI',
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '07:15', closes: '21:00' },
    ],
    areaServed: [
      { '@type': 'Place', name: 'Lower Parel' },
      { '@type': 'Place', name: 'Prabhadevi' },
      { '@type': 'Place', name: 'Worli' },
      { '@type': 'Place', name: 'Bandra Kurla Complex' },
      { '@type': 'Place', name: 'Mumbai' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+919702368612',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
