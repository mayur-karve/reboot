import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
})

export { urlFor } from './image'

export type BlogListPost = {
  _id: string
  title: string
  slug: string
  mainImage?: { asset?: { _ref?: string }; alt?: string } | null
  excerpt?: string | null
  publishedAt?: string | null
  author?: string | null
  categories?: string[] | null
}

export async function getAllPosts(): Promise<BlogListPost[]> {
  return client.fetch(
    `*[_type == "post" && defined(slug.current) && (!defined(publishedAt) || publishedAt <= now())] | order(publishedAt desc) {
      _id,
      title,
      "slug": slug.current,
      mainImage,
      excerpt,
      publishedAt,
      "author": author->name,
      "categories": categories[]->title
    }`
  )
}

export async function getPostBySlug(slug: string) {
  return client.fetch(
    `*[_type == "post" && slug.current == $slug && (!defined(publishedAt) || publishedAt <= now())][0] {
      _id,
      title,
      "slug": slug.current,
      mainImage,
      body,
      excerpt,
      metaDescription,
      publishedAt,
      _updatedAt,
      "author": author->name,
      "authorDetails": author->{
        name,
        role,
        credentials,
        "bio": pt::text(bio),
        image
      },
      "authorImage": author->image,
      "categories": categories[]->title,
      faqs
    }`,
    { slug }
  )
}

export async function getPostSlugs(): Promise<{ slug: string }[]> {
  return client.fetch(
    `*[_type == "post" && defined(slug.current) && (!defined(publishedAt) || publishedAt <= now())] { "slug": slug.current }`
  )
}
