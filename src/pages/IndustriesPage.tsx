import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, ArrowRight } from "lucide-react";
import type { CatalogProduct, SiteBootstrap } from "../types";

interface IndustriesPageProps {
  bootstrap: SiteBootstrap;
  products: CatalogProduct[];
  onOpenQuickRfq: (type?: string) => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({
  bootstrap,
  products,
  onOpenQuickRfq,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="pb-4 border-b border-[#E2DDD2] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest text-[#2B4C7E]">
            Sectors & Capabilities
          </div>
          <h1 className="text-3xl font-bold text-[#1F2933] tracking-tight mt-1">
            Industries Served ({bootstrap.industries.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onOpenQuickRfq("Product RFQ")}
          className="px-4 py-2 bg-[#D4A64A] hover:bg-[#BE9036] text-[#1F2933] text-xs font-bold uppercase tracking-wider rounded-lg shrink-0"
        >
          Request Sector Tooling Consultation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {bootstrap.industries.map((ind) => {
          const matchedTools = products.filter((p) =>
            p.industries.some((i) => i.toLowerCase() === ind.slug.toLowerCase())
          );

          return (
            <div
              key={ind.slug}
              className="bg-[#FAF8F2] border border-[#E2DDD2] rounded-xl p-5 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="p-2 bg-[#F5F1E8] border border-[#E2DDD2] rounded-lg text-[#1D3557]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 bg-[#F5F1E8] border border-[#E2DDD2] text-[#2B4C7E] rounded-lg">
                    {ind.is_primary_sector === 1 ? "Primary Sector" : "Specialty Capability"}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-[#1F2933]">{ind.industry_name}</h2>
                {ind.summary && (
                  <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                    {ind.summary}
                  </p>
                )}
                {ind.full_description && (
                  <div
                    className="mt-1.5 prose prose-xs max-w-none text-[#475569] leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: ind.full_description }}
                  />
                )}

                {matchedTools.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[#E2DDD2]">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[#475569] mb-2">
                      Matching Tooling ({matchedTools.length})
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {matchedTools.slice(0, 4).map((t) => (
                        <Link
                          key={t.slug}
                          to={`/products/${t.slug}`}
                          className="text-[11px] px-2 py-0.5 bg-[#F5F1E8] border border-[#E2DDD2] hover:border-[#1D3557] rounded-lg text-[#1F2933]"
                        >
                          {t.product_name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#E2DDD2] flex items-center justify-between">
                <Link
                  to={`/products?industry=${encodeURIComponent(ind.slug)}`}
                  className="text-xs font-semibold text-[#1D3557] hover:underline inline-flex items-center gap-1"
                >
                  <span>View Sector Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => onOpenQuickRfq("Product RFQ")}
                  className="text-[11px] font-semibold uppercase text-[#D97706] hover:underline"
                >
                  Sector RFQ
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
