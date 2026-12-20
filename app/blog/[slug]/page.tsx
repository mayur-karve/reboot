import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getPostBySlug, client, urlFor } from "@/sanity/lib/client";
import BlogPostingSchema from "@/components/schema/BlogPostingSchema";
import FAQSchema from "@/components/schema/FAQSchema";
import { FAQSection } from "@/components/faq-section";
import { BlogPortableText } from "@/components/blog/blog-portable-text";
import { BlogTableOfContents } from "@/components/blog/BlogTableOfContents";
import { BlogAuthorCard } from "@/components/blog/BlogAuthorCard";
import { extractH2Headings } from "@/lib/blog/headings";
import { blogHeadline, blogTitleTag } from "@/lib/blog/title-tag";

export const revalidate = 60;

function formatBlogDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function isPhysioClusterPost(categories?: string[]) {
  return (categories ?? []).some((category) =>
    /physio|back pain|rehab/i.test(category)
  )
}

// Generate Dynamic Metadata
export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const { slug } = params;

    const query = `*[_type == "post" && slug.current == $slug && (!defined(publishedAt) || publishedAt <= now())][0]{
    title,
    metaDescription,
    "thumbnail": mainImage.asset->url,
    "thumbnailAlt": mainImage.alt,
    excerpt,
    "date": publishedAt,
    "author": author->name,
  }`;

    const post = await client.fetch(query, { slug });

    if (!post) {
        return { title: "Blog | R3BOOT", description: "This blog post does not exist." };
    }

    const headline = blogHeadline(post.title)
    return {
        title: blogTitleTag(post.title),
        description: post.metaDescription || post.excerpt || "Read this article on our blog.",
        alternates: { canonical: `/blog/${slug}` },
        openGraph: {
            title: headline,
            description: post.metaDescription || post.excerpt,
            images: post.thumbnail ? [{ url: post.thumbnail, alt: post.thumbnailAlt || post.title }] : [],
            type: 'article',
            publishedTime: post.date,
            authors: [post.author],
        }
    };
}

export default async function BlogPostPage(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const post = await getPostBySlug(params.slug);

    if (!post) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 dark:bg-[#0A0A0A]">
                <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-4">Article Not Found</h1>
                <p className="text-gray-500 dark:text-gray-400 mb-8 font-medium">The post you&apos;re looking for might have been moved or deleted.</p>
                <Link
                    href="/blog"
                    className="bg-[#513394] text-white px-8 py-3 rounded-full font-bold hover:opacity-90 transition-all shadow-xl shadow-[#513394]/20"
                >
                    Back to Blog
                </Link>
            </div>
        );
    }

    const thumbnailUrl = post.mainImage ? urlFor(post.mainImage).url() : undefined;
    const tocItems = extractH2Headings(post.body);
    const displayUpdatedAt = post._updatedAt || post.publishedAt;
    const authorDetails = post.authorDetails ?? {
      name: post.author,
      image: post.authorImage,
    };

    return (
        <article className="min-h-screen dark:bg-[#0A0A0A] overflow-hidden pb-20 lg:pb-0">
            <BlogPostingSchema
                title={blogHeadline(post.title)}
                description={post.metaDescription || post.excerpt || post.title}
                slug={params.slug}
                publishedAt={post.publishedAt}
                dateModified={displayUpdatedAt}
                authorName={post.author}
                imageUrl={thumbnailUrl}
            />
            {post.faqs?.length > 0 && <FAQSchema faqs={post.faqs} />}
            {/* Hero Header */}
            <div className="relative h-[60vh] sm:h-[70vh] w-full">
                {post.mainImage && (
                    <Image
                        src={urlFor(post.mainImage).width(1920).quality(85).auto('format').url()} unoptimized
                        alt={post.mainImage?.alt || post.title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-24 container mx-auto">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors font-bold uppercase tracking-widest text-xs"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Articles
                    </Link>

                    <div className="flex flex-wrap gap-3 mb-6">
                        {post.categories?.map((cat: string, i: number) => (
                            <span key={i} className="px-4 py-1.5 bg-[#A78BFA] text-[#0A0A0A] text-[10px] font-black uppercase tracking-widest rounded-full">
                                {cat}
                            </span>
                        ))}
                    </div>

                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white mb-8 tracking-tighter leading-none max-w-4xl">
                        {blogHeadline(post.title)}
                    </h1>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full border-2 border-[#A78BFA] p-0.5">
                                {post.authorImage ? (
                                    <div className="relative w-full h-full rounded-full overflow-hidden">
                                        <Image src={urlFor(post.authorImage).width(96).quality(85).auto('format').url()} unoptimized alt={post.author ?? 'Author'} fill sizes="48px" className="object-cover" />
                                    </div>
                                ) : (
                                    <div className="w-full h-full rounded-full bg-[#A78BFA] flex items-center justify-center text-[#0A0A0A] font-black uppercase">
                                        {post.author?.charAt(0)}
                                    </div>
                                )}
                            </div>
                            <div>
                                <p className="text-white text-sm font-black uppercase tracking-widest">{post.author}</p>
                                <p className="text-white/60 text-xs font-bold uppercase tracking-widest mt-1">
                                    Published {formatBlogDate(post.publishedAt)}
                                    {post._updatedAt && post._updatedAt !== post.publishedAt && (
                                      <> · Updated {formatBlogDate(post._updatedAt)}</>
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="container mx-auto px-6 sm:px-12 lg:px-24 py-16 lg:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Main Content */}
                    <div className="lg:col-span-8">
                        <BlogTableOfContents items={tocItems} variant="inline" />
                        <div className="prose prose-lg dark:prose-invert max-w-none">
                            <BlogPortableText value={post.body ?? []} />
                        </div>
                        {isPhysioClusterPost(post.categories) && (
                          <div className="mt-12 mb-4 rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-8 sm:p-10">
                            <p className="text-[10px] font-black uppercase tracking-widest text-[#513394] dark:text-[#A78BFA] mb-3">
                              Physiotherapy in Dadar
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white tracking-tight leading-tight mb-4">
                              Book the assessment, not another stretch routine
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed font-medium mb-6">
                              If this is changing how you walk, train, or sit at a desk, it belongs with a physiotherapist. R3BOOT is in Dadar East, 5 minutes from the station.
                            </p>
                            <Link
                              href="/physiotherapy-dadar-mumbai"
                              className="inline-block bg-[#513394] text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:opacity-90 transition-all"
                            >
                              Physiotherapy at R3BOOT Dadar
                            </Link>
                          </div>
                        )}
                        <BlogAuthorCard author={authorDetails} />
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-4 space-y-8">
                        <div className="sticky top-32 space-y-8">
                            <BlogTableOfContents items={tocItems} variant="sidebar" />

                            <div className="bg-[#513394] p-10 rounded-3xl text-white shadow-2xl shadow-[#513394]/20 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-white/20 transition-all duration-700" />
                                <h3 className="text-2xl font-black mb-6 relative z-10 leading-tight">
                                  {isPhysioClusterPost(post.categories)
                                    ? 'Need physiotherapy in Dadar?'
                                    : 'Ready to start your recovery?'}
                                </h3>
                                <p className="text-white/80 font-medium mb-8 relative z-10">
                                  {isPhysioClusterPost(post.categories)
                                    ? 'Assessment first. Then a plan for back pain, sports injuries, or post-surgery rehab.'
                                    : 'Expertly guided sessions designed for your peak performance.'}
                                </p>
                                {isPhysioClusterPost(post.categories) ? (
                                  <Link
                                    href="/physiotherapy-dadar-mumbai"
                                    className="inline-block bg-white text-[#513394] px-8 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-gray-100 transition-all relative z-10 shadow-lg"
                                  >
                                    Book physiotherapy
                                  </Link>
                                ) : (
                                  <a
                                    href="tel:+919702368612"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block bg-white text-[#513394] px-8 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-gray-100 transition-all relative z-10 shadow-lg"
                                  >
                                    Call to Book
                                  </a>
                                )}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
            {post.faqs?.length > 0 && <FAQSection faqs={post.faqs} />}

        </article>
    );
}
