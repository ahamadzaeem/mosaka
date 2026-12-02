import { NextResponse } from 'next/server';
import { readProducts, writeProducts, slugify } from '../../../../lib/productsStore';

export const dynamic = 'force-dynamic';

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const products = readProducts();

    const index = products.findIndex((p) => p.id === id || p.slug === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const existing = products[index];
    const image = body.image !== undefined ? String(body.image).trim() : existing.image;
    const images =
      Array.isArray(body.images) && body.images.length > 0
        ? body.images
        : image
          ? [image]
          : existing.images;

    const buyLinks = Array.isArray(body.buyLinks)
      ? body.buyLinks
          .filter((l) => l && l.platform && l.url)
          .map((l) => ({
            platform: String(l.platform).trim(),
            url: String(l.url).trim(),
          }))
      : existing.buyLinks || [];

    const updated = {
      ...existing,
      name: body.name !== undefined ? String(body.name).trim() : existing.name,
      slug: body.slug ? slugify(body.slug) : existing.slug,
      category: body.category !== undefined ? String(body.category).trim() : existing.category,
      subcategory: body.subcategory !== undefined ? String(body.subcategory).trim() : existing.subcategory,
      price: body.price !== undefined ? Number(body.price) || 0 : existing.price,
      material: body.material !== undefined ? String(body.material).trim() : existing.material,
      finish: body.finish !== undefined ? String(body.finish).trim() : existing.finish,
      tagline: body.tagline !== undefined ? String(body.tagline).trim() : existing.tagline,
      description: body.description !== undefined ? String(body.description).trim() : existing.description,
      dimensions: body.dimensions !== undefined ? String(body.dimensions).trim() : existing.dimensions,
      image,
      images,
      inStock: body.inStock !== undefined ? Boolean(body.inStock) : existing.inStock,
      buyLinks,
    };

    products[index] = updated;
    writeProducts(products);

    return NextResponse.json({ product: updated });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    const products = readProducts();
    const filtered = products.filter((p) => p.id !== id && p.slug !== id);

    if (filtered.length === products.length) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    writeProducts(filtered);
    return NextResponse.json({ deleted: id });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to delete product' }, { status: 500 });
  }
}

