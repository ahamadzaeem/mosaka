import { readProducts } from '../../../lib/productsStore';
import ProductDetailClient from './ProductDetailClient';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const products = await readProducts();
  const product = products.find((p) => p.slug === resolvedParams?.slug) || null;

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
  const products = await readProducts();
  const product = products.find((p) => p.slug === resolvedParams?.slug) || null;

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
