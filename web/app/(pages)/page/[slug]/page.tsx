import React from "react";
import website from "@/app/config/website";
import { Metadata, NextPage } from "next";
import { getPage } from "@/app/sanity-api/sanity-queries";
import { notFound } from "next/navigation";
import { client } from "@/app/sanity-api/sanity.client";
import { SANITY_CACHE_TAG } from "@/app/sanity-api/sanity.live";
import { PortableText } from "next-sanity";
import { stegaClean } from "@sanity/client/stega";
import portableTextComponents from "@/app/sanity-api/portableTextComponents";
import ContentPage from "@/app/components/ContentPage";

type Params = Promise<{ slug: string }>;

type PageProps = {
  params: Params;
};

// ISR : pages pré-générées au build, les nouveaux slugs sont générés à la
// première visite (dynamicParams = true par défaut), purge via /api/revalidate.
export async function generateStaticParams() {
  const slugs = await client
    .withConfig({ stega: false, perspective: "published", useCdn: false })
    .fetch<
      string[]
    >(`*[_type == "page" && defined(slug.current)].slug.current`, {}, { next: { tags: [SANITY_CACHE_TAG] } });
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPage(slug, false);
  return {
    title: `${data?.seo?.metaTitle || data?.title || ""}`,
    description: data?.seo?.metaDescription,
    openGraph: {
      images: data?.seo?.metaImage?.asset?.url || website.image,
    },
  };
}

const Page: NextPage<PageProps> = async ({ params }) => {
  const { slug } = await params;
  const data = await getPage(slug);

  if (!data) return notFound();

  return (
    <div className='template template--page' data-template='page'>
      <ContentPage input={data} />
    </div>
  );
};

export default Page;
