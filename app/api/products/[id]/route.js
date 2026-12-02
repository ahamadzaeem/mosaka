import { NextResponse } from 'next/server';
import { updateProduct, deleteProduct, slugify } from '../../../../lib/productsStore';

export const dynamic = 'force-dynamic';

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updates = {};
    if (body.name !== undefined) updates.name = String(body.name).trim();
    if (body.slug) updates.slug = slugify(body.slug);
    if (body.category !== undefined) updates.category = String(body.category).trim();
    if (body.subcategory !== undefined) updates.subcategory = String(body.subcategory).trim();
    if (body.price !== undefined) updates.price = Number(body.price) || 0;
    if (body.material !== undefined) updates.material = String(body.material).trim();
    if (body.finish !== undefined) updates.finish = String(body.finish).trim();
    if (body.tagline !== undefined) updates.tagline = String(body.tagline).trim();
    if (body.description !== undefined) updates.description = String(body.description).trim();
    if (body.dimensions !== undefined) updates.dimensions = String(body.dimensions).trim();
    if (body.inStock !== undefined) updates.inStock = Boolean(body.inStock);

    if (body.image !== undefined) {
      const image = String(body.image).trim();
      updates.image = image;
      updates.images =
        Array.isArray(body.images) && body.images.length > 0 ? body.images : [image];
    } else if (Array.isArray(body.images) && body.images.length > 0) {
      updates.images = body.images;
    }

    if (Array.isArray(body.buyLinks)) {
      updates.buyLinks = body.buyLinks
        .filter((l) => l && l.platform && l.url)
        .map((l) => ({
          platform: String(l.platform).trim(),
          url: String(l.url).trim(),
        }));
    }

    const updated = await updateProduct(id, updates);
    if (!updated) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ product: updated });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    await deleteProduct(id);
    return NextResponse.json({ deleted: id });
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Failed to delete product' }, { status: 500 });
  }
}
