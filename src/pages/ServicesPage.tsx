import React from "react";
import { ArrowRight } from "lucide-react";
import type { SiteBootstrap } from "../types";
import { SafeImage } from "../components/SafeImage";

interface ServicesPageProps {
  bootstrap: SiteBootstrap;
  onOpenQuickRfq: (type?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  bootstrap,
  onOpenQuickRfq,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="pb-4 border-b border-[#E2DDD2] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest text-[#2B4C7E]">
            Tool Life Extension & Precision Reconditioning
          </div>
          <h1 className="text-3xl font-bold text-[#1F2933] tracking-tight mt-1">
            Re-lapping, Re-tipping & CNC Re-grinding
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onOpenQuickRfq("Service Inquiry")}
          className="px-4 py-2.5 bg-[#D4A64A] hover:bg-[#BE9036] text-[#1F2933] text-xs font-bold uppercase tracking-wider rounded-lg inline-flex items-center gap-2 shrink-0"
        >
          <span>Request Service Quote</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-8">
        {bootstrap.services.map((srv) => (
          <section
            key={srv.slug}
            className="bg-[#FAF8F2] border border-[#E2DDD2] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 bg-[#F5F1E8] border-b lg:border-b-0 lg:border-r border-[#E2DDD2] p-6 flex flex-col items-center justify-center gap-4">
              <SafeImage
                src={srv.primary_image}
                alt={srv.service_name}
                loading="lazy"
                className="max-h-52 object-contain"
                fallbackClassName="flex items-center justify-center text-slate-300 h-32"
              />
              {srv.process_diagram_image && srv.process_diagram_image !== srv.primary_image && (
                <SafeImage
                  src={srv.process_diagram_image}
                  alt={`${srv.service_name} process`}
                  loading="lazy"
                  className="max-h-40 object-contain border border-[#E2DDD2] bg-[#FAF8F2] p-2 rounded-lg"
                  fallbackClassName="hidden"
                />
              )}
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-[#1D3557]">
                  {srv.service_name}
                </h2>
                {srv.summary && (
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {srv.summary}
                  </p>
                )}
                {srv.full_description && (
                  <div
                    className="mt-2 prose prose-sm max-w-none text-[#475569] leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: srv.full_description }}
                  />
                )}

                {srv.steps && srv.steps.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                      Process Breakdown
                    </div>
                    <div className="space-y-3">
                      {srv.steps.map((st) => (
                        <div
                          key={st.step_no}
                          className="p-3.5 bg-[#F5F1E8] border border-[#E2DDD2] rounded-lg flex items-start gap-3"
                        >
                          <span className="inline-flex items-center justify-center w-6 h-6 bg-[#1D3557] text-white font-mono text-xs font-bold rounded-lg shrink-0 tabular-nums">
                            {st.step_no}
                          </span>
                          <div>
                            <div className="text-sm font-bold text-[#1F2933]">
                              {st.title}
                            </div>
                            {st.detail && (
                              <div className="text-xs text-[#475569] mt-0.5">
                                {st.detail}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onOpenQuickRfq("Service Inquiry")}
                  className="px-4 py-2 bg-[#1D3557] hover:bg-[#142640] text-white text-xs font-semibold uppercase tracking-wider rounded-lg"
                >
                  Schedule {srv.service_name} Batch
                </button>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
