import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronRight,
  Plus,
  Check,
  FileText,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import { fetchProductDetail } from "../api/client";
import { getShortlistItemKey, type CatalogProduct, type ProductDetail, type ShortlistItem } from "../types";
import { SafeImage } from "../components/SafeImage";
import { useDocumentSeo } from "../utils/seo";

interface ProductDetailPageProps {
  shortlist: ShortlistItem[];
  onAddToShortlist: (product: CatalogProduct) => void;
  onOpenQuickRfq: (type?: string, product?: CatalogProduct) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  shortlist,
  onAddToShortlist,
  onOpenQuickRfq,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const [detail, setDetail] = useState<ProductDetail | null>(null);
  const [activeImg, setActiveImg] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDetail = useCallback(() => {
    if (!slug) return;
    setLoading(true);
    setError("");
    fetchProductDetail(slug)
      .then((res) => {
        setDetail(res);
        setActiveImg(res.primary_image || res.gallery?.[0]?.image || "");
      })
      .catch(() => {
        setDetail(null);
        setError("Product not found.");
      })
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  const jsonLd = useMemo(() => {
    if (!detail) return null;
    const data: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: detail.product_name,
      description: detail.short_summary || detail.product_name,
      category: detail.category_name,
      brand: { "@type": "Brand", name: "MATCUT SOLUTIONS" },
      url: `${window.location.origin}/products/${detail.slug}`,
    };
    if (detail.item_code) data.sku = detail.item_code;
    if (detail.primary_image) {
      data.image = new URL(detail.primary_image, window.location.origin).toString();
    }
    return data;
  }, [detail]);

  useDocumentSeo({
    title: detail
      ? `${detail.product_name} | MATCUT SOLUTIONS`
      : error
        ? "Product Not Found | MATCUT SOLUTIONS"
        : "Loading Tool Specifications | MATCUT SOLUTIONS",
    description: detail?.short_summary || undefined,
    canonicalPath: detail ? `/products/${detail.slug}` : undefined,
    ogType: detail ? "product" : "website",
    ogImage: detail?.primary_image,
    noindex: Boolean(!loading && (error || !detail)),
    jsonLd,
  });

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center text-sm text-[#475569]">
        Loading technical specifications...
      </div>
    );
  }

  if (error || !detail) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center space-y-3">
        <p className="text-base font-bold text-[#1F2933]">{error || "Product not found."}</p>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={loadDetail}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FAF8F2] border border-[#C7BEB0] hover:border-[#1D3557] text-[#1F2933] text-xs font-semibold uppercase rounded-lg"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
          <Link
            to="/products"
            className="inline-block px-4 py-2 bg-[#1D3557] text-white text-xs font-semibold uppercase rounded-lg"
          >
            Back to Catalogue
          </Link>
        </div>
      </div>
    );
  }

  const allImages = [
    ...(detail.primary_image ? [{ image: detail.primary_image, caption: detail.product_name }] : []),
    ...(detail.gallery || []),
  ];
  const inShortlist = shortlist.some((s) => getShortlistItemKey(s) === getShortlistItemKey(detail));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-[#475569] mb-6">
        <Link to="/" className="hover:text-[#1D3557]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/products" className="hover:text-[#1D3557]">Products</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          to={`/products?category=${encodeURIComponent(detail.category)}`}
          className="hover:text-[#1D3557]"
        >
          {detail.category_name}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-[#1F2933] truncate">{detail.product_name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Image Gallery */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-[#FAF8F2] border border-[#E2DDD2] rounded-xl h-80 sm:h-96 p-6 flex items-center justify-center">
            <SafeImage
              src={activeImg}
              alt={detail.product_name}
              loading="eager"
              className="max-h-full max-w-full object-contain"
              fallbackClassName="flex items-center justify-center text-slate-300"
            />
          </div>
          {allImages.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto">
              {allImages.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImg(img.image)}
                  className={`w-16 h-16 bg-[#FAF8F2] border rounded-lg p-1 shrink-0 ${
                    activeImg === img.image ? "border-[#1D3557] ring-1 ring-[#1D3557]" : "border-[#E2DDD2]"
                  }`}
                >
                  <SafeImage
                    src={img.image}
                    alt={`${detail.product_name} view ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-contain"
                    fallbackClassName="flex items-center justify-center text-slate-300 w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Specs & Actions */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-[#FAF8F2] border border-[#E2DDD2] rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider bg-[#F5F1E8] border border-[#E2DDD2] text-[#2B4C7E] rounded-lg">
                {detail.category_name}
              </span>
              {detail.tool_material && (
                <span className="px-2 py-0.5 text-[11px] font-mono font-semibold uppercase bg-[#1D3557] text-white rounded-lg">
                  {detail.tool_material}
                </span>
              )}
              {detail.item_code && (
                <span className="px-2 py-0.5 text-[11px] font-mono text-[#475569] bg-slate-50 border border-[#E2DDD2] rounded-lg">
                  SKU: {detail.item_code}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#1F2933] tracking-tight">
              {detail.product_name}
            </h1>

            {detail.short_summary && (
              <p className="text-sm text-[#475569] leading-relaxed">{detail.short_summary}</p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {(detail.min_diameter_mm || detail.max_diameter_mm) ? (
                <div className="p-3 bg-[#F5F1E8] border border-[#E2DDD2] rounded-lg">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                    Diameter Range
                  </div>
                  <div className="text-sm font-mono font-bold text-[#1D3557] tabular-nums mt-0.5">
                    Ø {detail.min_diameter_mm} – {detail.max_diameter_mm} mm
                  </div>
                </div>
              ) : null}
              {detail.moq && (
                <div className="p-3 bg-[#F5F1E8] border border-[#E2DDD2] rounded-lg">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                    MOQ
                  </div>
                  <div className="text-sm font-mono font-bold text-[#1F2933] mt-0.5">
                    {detail.moq}
                  </div>
                </div>
              )}
              {detail.lead_time && (
                <div className="p-3 bg-[#F5F1E8] border border-[#E2DDD2] rounded-lg">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                    Lead Time
                  </div>
                  <div className="text-sm font-mono font-bold text-[#1F2933] mt-0.5">
                    {detail.lead_time}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuickRfq("Product RFQ", detail)}
                className="px-5 py-2.5 bg-[#D4A64A] hover:bg-[#BE9036] text-[#1F2933] text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
              >
                Request Quote for This Tool
              </button>
              <button
                type="button"
                onClick={() => onAddToShortlist(detail)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border rounded-lg transition-colors ${
                  inShortlist
                    ? "bg-emerald-700 text-white border-emerald-700"
                    : "bg-[#FAF8F2] text-[#1D3557] border-[#1D3557] hover:bg-[#F5F1E8]"
                }`}
              >
                {inShortlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{inShortlist ? "In RFQ Shortlist" : "Add to RFQ Shortlist"}</span>
              </button>
              {detail.datasheet_pdf && (
                <a
                  href={detail.datasheet_pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border border-[#C7BEB0] text-[#1F2933] hover:border-[#1D3557] rounded-lg"
                >
                  <FileText className="w-4 h-4" />
                  <span>Datasheet PDF</span>
                </a>
              )}
            </div>
          </div>

          {/* Technical Specs Table */}
          {detail.specs && detail.specs.length > 0 && (
            <div className="bg-[#FAF8F2] border border-[#E2DDD2] rounded-xl overflow-hidden">
              <div className="px-5 py-3 bg-[#F5F1E8] border-b border-[#E2DDD2] text-xs font-bold uppercase tracking-wider text-[#1D3557]">
                Technical Specifications
              </div>
              <table className="w-full text-xs border-collapse">
                <tbody className="divide-y divide-[#E2DDD2]">
                  {detail.specs.map((s, idx) => (
                    <tr key={idx}>
                      <td className="p-3 font-medium text-[#475569] w-1/2 bg-[#F5F1E8]">
                        {s.parameter}
                      </td>
                      <td className="p-3 font-mono font-semibold text-[#1F2933] tabular-nums">
                        {s.value}
                        {s.unit ? ` ${s.unit}` : ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Applicable Industries */}
          {detail.industries && detail.industries.length > 0 && (
            <div className="bg-[#FAF8F2] border border-[#E2DDD2] rounded-xl p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1D3557] mb-3">
                Applicable Industries
              </div>
              <div className="flex flex-wrap gap-2">
                {detail.industries.map((ind) => (
                  <Link
                    key={ind}
                    to={`/products?industry=${encodeURIComponent(ind)}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F5F1E8] border border-[#E2DDD2] hover:border-[#1D3557] rounded-lg text-xs font-medium text-[#1F2933]"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1D3557]" />
                    <span className="capitalize">{ind.replace(/-/g, " ")}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
