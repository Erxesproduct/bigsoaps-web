import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  formatMnt,
  getAllProducts,
  getEffectivePrice,
  getProductBySlugOrId,
  getRelatedProducts,
} from "@/lib/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlugOrId(slug);
  if (!product) {
    return { title: "Бүтээгдэхүүн олдсонгүй | BIGSOAPS" };
  }
  return {
    title: `${product.name} (${formatMnt(getEffectivePrice(product))}) | San Francisco Soap Mongolia`,
    description: product.shortDescription || product.name,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlugOrId(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  return <ProductDetailClient product={product} related={related} />;
}
