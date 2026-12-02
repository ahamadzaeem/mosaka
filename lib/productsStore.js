import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'products.json');
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function hasSupabase() {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

function supabaseHeaders(extra = {}) {
  return {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

function readLocalProducts() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function readProducts() {
  if (!hasSupabase()) return readLocalProducts();

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/products?select=*&order=created_at.desc`, {
      headers: supabaseHeaders(),
      cache: 'no-store',
    });
    if (!res.ok) return readLocalProducts();
    const rows = await res.json();
    return Array.isArray(rows) ? rows : readLocalProducts();
  } catch {
    return readLocalProducts();
  }
}

export async function readProductBySlug(slug) {
  if (!hasSupabase()) {
    return readLocalProducts().find((p) => p.slug === slug) || null;
  }

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/products?slug=eq.${encodeURIComponent(slug)}&select=*&limit=1`,
      {
        headers: supabaseHeaders(),
        cache: 'no-store',
      }
    );
    if (!res.ok) return readLocalProducts().find((p) => p.slug === slug) || null;
    const rows = await res.json();
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  } catch {
    return readLocalProducts().find((p) => p.slug === slug) || null;
  }
}

export async function createProduct(product) {
  if (!hasSupabase()) {
    throw new Error('Supabase is not configured');
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/products`, {
    method: 'POST',
    headers: supabaseHeaders({ Prefer: 'return=representation' }),
    body: JSON.stringify(product),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase insert failed: ${errText}`);
  }

  const rows = await res.json();
  return Array.isArray(rows) ? rows[0] : rows;
}

export async function updateProduct(id, updates) {
  if (!hasSupabase()) {
    throw new Error('Supabase is not configured');
  }

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      headers: supabaseHeaders({ Prefer: 'return=representation' }),
      body: JSON.stringify(updates),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase update failed: ${errText}`);
  }

  const rows = await res.json();
  return Array.isArray(rows) ? rows[0] : rows;
}

export async function deleteProduct(id) {
  if (!hasSupabase()) {
    throw new Error('Supabase is not configured');
  }

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(id)}`,
    {
      method: 'DELETE',
      headers: supabaseHeaders(),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase delete failed: ${errText}`);
  }

  return true;
}
