import React from 'react';
import { notFound } from 'next/navigation';
import { getProductBySlug, products } from '../../data/products';
import ProductDetailClient from './ProductDetailClient';

// Enable static HTML generation at build time
export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function Page({ params }: PageProps) {
  // Await params promise as per Next.js 15/16 conventions
  const { slug } = await params;
  
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
