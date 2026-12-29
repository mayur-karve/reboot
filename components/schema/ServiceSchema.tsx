const SITE_URL = 'https://www.r3boot.in'

type ServiceSchemaProps = {
  serviceName: string
  description: string
  serviceUrl?: string
  areaServed?: string
  /** Prices in INR, shown on the page. */
  offers?: { name: string; price: number }[]
  /** Clinic that delivers the service. City-wide pages list both. */
  clinics?: ('dadar' | 'lower-parel')[]
  serviceType?: string
  image?: string
}

const CLINIC_IDS = {
  dadar: `${SITE_URL}/#organization`,
  'lower-parel': `${SITE_URL}/#organization-lower-parel`,
} as const

export default function ServiceSchema({
  serviceName,
  description,
  serviceUrl,
  areaServed = 'Mumbai',
  offers,
  clinics = ['dadar'],
  serviceType,
  image,
}: ServiceSchemaProps) {
  const url = serviceUrl ?? SITE_URL
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description,
    url,
    ...(serviceType && { serviceType }),
    ...(image && { image: image.startsWith('http') ? image : `${SITE_URL}${image}` }),
    provider: clinics.length === 1 ? { '@id': CLINIC_IDS[clinics[0]] } : clinics.map((c) => ({ '@id': CLINIC_IDS[c] })),
    areaServed: {
      '@type': 'Place',
      name: areaServed,
    },
    ...(offers?.length && {
      offers: offers.map((offer) => ({
        '@type': 'Offer',
        name: offer.name,
        price: offer.price,
        priceCurrency: 'INR',
        url,
      })),
    }),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
