import type { Metadata } from "next";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPostBySlug, getRelatedPosts, getReadingTime } from "@/lib/posts";
import BlogTableOfContents, { type TableOfContentsItem } from "@/components/BlogTableOfContents";
import { serializeJsonLd } from "@/lib/json-ld";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { getFeatureForTags } from "@/lib/features";

const SITE_URL = "https://schoolkit.ng";

export const dynamicParams = false;

// Long posts get a table of contents; short ones read fine without.
const MIN_TOC_HEADINGS = 5;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { robots: { index: false, follow: false } };

  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: post.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      url,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
      tags: post.tags,
      images: [
        {
          url: `${SITE_URL}${post.coverImage}`,
          alt: post.imageAlt ?? post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.seoDescription,
      images: [`${SITE_URL}${post.coverImage}`],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);
  const url = `${SITE_URL}/blog/${post.slug}`;

  const readingTime = getReadingTime(post.content);
  const tableOfContents = getTableOfContents(post.content);
  const feature = getFeatureForTags(post.tags);
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}${post.coverImage}`,
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    author: {
      "@type": "Organization",
      name: "SchoolKit",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "SchoolKit",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/favicon.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  const faqJsonLd = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : undefined;

  return (
    <div className="blog-wrap">
      <Link href="/blog" className="blog-back">
        ← Back to blog
      </Link>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }}
      />

      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        />
      )}

      <article>
        <header className="blog-post-header">
          <div className="blog-eye">
            {post.tags[0] ?? "SchoolKit"} · {formatDate(post.date)} · {readingTime} min read
          </div>
          <h1>{post.title}</h1>
          <p className="blog-post-meta">{post.description}</p>
        </header>

        <Image
          className="blog-cover"
          src={post.coverImage}
          alt={post.imageAlt ?? post.title}
          width={post.coverWidth ?? 1200}
          height={post.coverHeight ?? 630}
          priority
        />

        {tableOfContents.length >= MIN_TOC_HEADINGS && <BlogTableOfContents items={tableOfContents} />}

        <div className="blog-post-body">
          <MDXRemote
            source={post.content}
            // GitHub-flavoured Markdown: without it, pipe tables render as raw text.
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            components={{
              h2: ({ children }) => <h2 id={headingId(children)}>{children}</h2>,
              h3: ({ children }) => <h3 id={headingId(children)}>{children}</h3>,
            }}
          />
        </div>

        {feature && (
          <p className="blog-feature-link">
            See how SchoolKit handles this:{" "}
            <Link href={`/features/${feature.slug}`}>{feature.name.toLowerCase()} for Nigerian schools</Link>
          </p>
        )}

        <div className="blog-cta">
          <h3>Ready to run your school on SchoolKit?</h3>
          <p>Free for up to 100 students, with full setup support and a direct line to the team.</p>
          <a href={BRAND.signupUrl} className="pill">
            Sign up your school
          </a>{" "}
          <Link href="/#join" className="text-link">
            Talk to us
          </Link>
        </div>

        {related.length > 0 && (
          <div className="blog-related">
            <h3>Related reading</h3>
            <div className="blog-related-grid">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="blog-related-card">
                  <div className="meta">{formatDate(r.date)}</div>
                  <h4>{r.title}</h4>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}

function getTableOfContents(content: string): TableOfContentsItem[] {
  return content
    .split("\n")
    .map((line) => line.match(/^(##)\s+(.+)$/))
    .filter((match): match is RegExpMatchArray => Boolean(match))
    .map((match) => ({
      id: slugifyHeading(match[2]),
      label: match[2].replace(/[*_`]/g, ""),
      level: match[1].length as 2 | 3,
    }));
}

function headingId(children: React.ReactNode): string {
  return slugifyHeading(plainText(children));
}

function plainText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (node && typeof node === "object" && "props" in node) {
    return plainText((node as React.ReactElement<{ children?: React.ReactNode }>).props.children);
  }
  return "";
}

function slugifyHeading(value: string): string {
  return value
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
