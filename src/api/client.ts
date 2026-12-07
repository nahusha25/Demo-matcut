import type {
  CatalogProduct,
  InfrastructurePageData,
  ProductDetail,
  SiteBootstrap,
} from "../types";

declare global {
  interface Window {
    frappe?: { csrf_token?: string };
    __MATCUT_BOOT__?: {
      csrf_token?: string;
      bootstrap?: SiteBootstrap;
    };
  }
}

let bootstrapCache: SiteBootstrap | null = null;
let catalogCache: { products: CatalogProduct[]; total: number } | null = null;
let detailsCache: Record<string, ProductDetail> | null = null;
let infraCache: InfrastructurePageData | null = null;

export async function fetchBootstrap(): Promise<SiteBootstrap> {
  if (window.__MATCUT_BOOT__?.bootstrap) {
    return window.__MATCUT_BOOT__.bootstrap;
  }
  if (bootstrapCache) return bootstrapCache;
  const res = await fetch("/data/bootstrap.json");
  if (!res.ok) throw new Error("Failed to load site bootstrap");
  bootstrapCache = (await res.json()) as SiteBootstrap;
  return bootstrapCache;
}

export async function fetchCatalog(params?: {
  category?: string;
  industry?: string;
  featured_only?: number;
  search?: string;
}): Promise<{ products: CatalogProduct[]; total: number }> {
  if (!catalogCache) {
    const res = await fetch("/data/catalog.json");
    if (!res.ok) throw new Error("Failed to load catalog");
    catalogCache = (await res.json()) as { products: CatalogProduct[]; total: number };
  }

  let items = [...catalogCache.products];

  if (params?.category) {
    items = items.filter((p) => p.category === params.category);
  }
  if (params?.industry) {
    items = items.filter((p) =>
      Array.isArray((p as unknown as { industries?: string[] }).industries)
        ? (p as unknown as { industries?: string[] }).industries?.includes(params.industry!)
        : true
    );
  }
  if (params?.featured_only) {
    items = items.filter((p) => p.is_featured);
  }
  if (params?.search) {
    const q = params.search.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.product_name.toLowerCase().includes(q) ||
        (p.category_name || "").toLowerCase().includes(q) ||
        (p.slug || "").toLowerCase().includes(q)
    );
  }

  return { products: items, total: items.length };
}

export async function fetchProductDetail(slug: string): Promise<ProductDetail> {
  if (!detailsCache) {
    const res = await fetch("/data/product_details.json");
    if (!res.ok) throw new Error("Failed to load product detail");
    detailsCache = (await res.json()) as Record<string, ProductDetail>;
  }
  const detail = detailsCache[slug];
  if (!detail) throw new Error("Product not found");
  return detail;
}

export async function fetchInfrastructurePage(): Promise<InfrastructurePageData> {
  if (infraCache) return infraCache;
  const res = await fetch("/data/infrastructure.json");
  if (!res.ok) throw new Error("Failed to load infrastructure data");
  infraCache = (await res.json()) as InfrastructurePageData;
  return infraCache;
}

export async function submitQuoteRequest(_formData: FormData): Promise<{
  ok: boolean;
  request_id: string;
  status: string;
}> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    ok: true,
    request_id: generateIdempotencyKey().slice(0, 12).toUpperCase(),
    status: "Received",
  };
}

export function generateIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `rfq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}
