const SITE_URL = 'https://www.r3boot.in'

type ServiceSchemaProps = {
  serviceName: string
  description: string
  serviceUrl?: string
  areaServed?: string
  /** Prices in INR, shown on the page. */
  offers?: { name: string; price: number }[]
}

export default function ServiceSchema({
  serviceName,
  description,
  serviceUrl,
  areaServed = 'Mumbai',
  offers,
}: ServiceSchemaProps) {
  const url = serviceUrl ?? SITE_URL
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    description,
    url,
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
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
