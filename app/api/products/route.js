import { NextResponse } from 'next/server';
import { readProducts, writeProducts, slugify } from '../../../lib/productsStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  const products = readProducts();
  return NextResponse.json({ products });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const products = readProducts();

    const name = String(body.name || '').trim();
    if (!name) {
      return NextResponse.json({ error: 'Product name is required' }, { status: 400 });
    }

    const baseSlug = slugify(body.slug || name) || `product-${Date.now()}`;
    let uniqueSlug = baseSlug;
    let counter = 2;
    while (products.some((p) => p.slug === uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${counter++}`;
    }

    const image = String(body.image || '/images/col_wood_exact_match.jpg').trim();
    const images = Array.isArray(body.images) && body.images.length > 0 ? body.images : [image];

    const buyLinks = Array.isArray(body.buyLinks)
      ? body.buyLinks
          .filter((l) => l && l.platform && l.url)
          .map((l) => ({
            platform: String(l.platform).trim(),
            url: String(l.url).trim(),
          }))
      : [];

    const newProduct = {
      id: body.id || `mosaka-${Date.now()}`,
      slug: uniqueSlug,
      name,
      category: String(body.category || 'Basins').trim(),
      subcategory: String(body.subcategory || '').trim(),
      price: Number(body.price) || 0,
      material: String(body.material || '').trim(),
      finish: String(body.finish || '').trim(),
      tagline: String(body.tagline || '').trim(),
      description: String(body.description || '').trim(),
      dimensions: String(body.dimensions || '').trim(),
      image,
      images,
      inStock: body.inStock !== false,
      buyLinks,
    };

    products.unshift(newProduct);
    writeProducts(products);

    return NextResponse.json({ product: newProduct }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to create product' }, { status: 500 });
  }
}

