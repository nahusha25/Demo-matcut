import React, { useState } from 'react';
import { CheckCircle2, Cpu, Factory, Maximize2, Microscope, X } from 'lucide-react';
import {
  DEPARTMENT_MACHINES,
  DEPARTMENT_TABS,
  MASTER_MACHINE_LIST,
  type MachineSpec,
} from '../data/machinery';

type DeptId = (typeof DEPARTMENT_TABS)[number]['id'];

export const MachineryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DeptId>('pcd');
  const [lightbox, setLightbox] = useState<MachineSpec | null>(null);

  const machines = DEPARTMENT_MACHINES.filter((m) => m.department === activeTab);

  return (
    <div className="py-10 lg:py-14">
      <div className="container-x">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1c4e80]">
            ₹20 Cr Plant &amp; Metrology Infrastructure
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Machinery &amp; Quality Control Lab
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
            All-new machines installed across every department—PCD, Carbide &amp; Tool Holder, Gauges, Fixtures, and Quality Check—inside our 1,750 sq.mtr (28,500 sq.ft RCC) manufacturing facility.
          </p>
        </div>

        {/* Department Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {DEPARTMENT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                activeTab === tab.id
                  ? 'bg-[#1c4e80] text-white shadow-xs'
                  : 'border border-[#b8bec5] bg-[#eceef1] text-[#1e2126] hover:border-[#1c4e80]'
              }`}
            >
              {tab.id === 'quality' ? (
                <Microscope className="h-4 w-4" />
              ) : (
                <Cpu className="h-4 w-4" />
              )}
              <span>{tab.label}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-[#f4cb63]'
                    : 'bg-[#dfe3e8] text-[#4a4e54]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Department Machines Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {machines.map((m) => (
            <div
              key={m.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#b8bec5] bg-[#eceef1] shadow-xs sm:flex-row"
            >
              {m.image && (
                <button
                  type="button"
                  onClick={() => setLightbox(m)}
                  className="group relative flex h-56 w-full shrink-0 items-center justify-center bg-slate-100 sm:h-auto sm:w-52"
                  aria-label={`Inspect ${m.name} photo`}
                >
                  <img
                    src={m.image}
                    alt={m.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2 right-2 rounded bg-[#1e2126]/80 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>
              )}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  {m.make && (
                    <span className="inline-block rounded-md bg-[#eef4fa] px-2 py-0.5 text-[11px] font-bold text-[#1c4e80]">
                      {m.make}
                    </span>
                  )}
                  <h2 className="mt-1.5 text-lg font-extrabold text-slate-900">
                    {m.name}
                  </h2>
                  <p className="text-xs font-semibold text-slate-500">{m.model}</p>

                  <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                    {m.specs.map((spec, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1c4e80]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Complete Master List of Machines (Page 16) */}
        <div className="mt-14 rounded-2xl border border-[#b8bec5] bg-[#eceef1] p-6 shadow-xs sm:p-8">
          <div className="mb-6 flex items-center gap-2.5">
            <Factory className="h-6 w-6 text-[#1c4e80]" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                Complete List of Machines &amp; Inspection Systems
              </h2>
              <p className="text-xs text-slate-500">
                Installed across PCD, Carbide, Tool Holder, Gauges, Fixtures &amp; Quality Lab
              </p>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {MASTER_MACHINE_LIST.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-800"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#1c4e80] text-[10px] font-bold text-white">
                  {idx + 1}
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Machine Photo Lightbox */}
      {lightbox && lightbox.image && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
        >
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#1e2126] text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <h3 className="text-base font-extrabold">{lightbox.name}</h3>
                <p className="text-xs text-[#f4cb63]">{lightbox.model}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="rounded-lg p-1.5 text-gray-300 hover:bg-white/10 hover:text-white"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-black/40 p-3">
              <img
                src={lightbox.image}
                alt={lightbox.name}
                className="mx-auto max-h-[65vh] w-auto rounded-lg object-contain"
              />
            </div>
            <div className="border-t border-white/10 px-5 py-4">
              <ul className="space-y-1 text-xs text-gray-300">
                {lightbox.specs.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
