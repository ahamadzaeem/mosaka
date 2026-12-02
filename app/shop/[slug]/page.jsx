import { cache } from 'react';
import { readProductBySlug } from '../../../lib/productsStore';
import ProductDetailClient from './ProductDetailClient';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

const getCachedProduct = cache(async (slug) => readProductBySlug(slug));

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const product = await getCachedProduct(resolvedParams?.slug);

  if (!product) {
    return {
      title: 'Product Not Found | MOSAKA BATHWARE',
    };
  }

  return {
    title: `${product.name} | MOSAKA BATHWARE`,
    description:
      product.tagline ||
      product.description ||
      'Architectural luxury bathware from Dubai, UAE.',
    openGraph: {
      title: product.name,
      description: product.tagline || product.description,
      images: product.image ? [product.image] : [],
    },
  };
}

export default async function ProductPage({ params }) {
  const resolvedParams = await params;
  const product = await getCachedProduct(resolvedParams?.slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
