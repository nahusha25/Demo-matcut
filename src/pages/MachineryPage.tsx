import React, { useState } from 'react';
import { CheckCircle2, Cpu, Factory, Microscope } from 'lucide-react';
import {
  DEPARTMENT_MACHINES,
  DEPARTMENT_TABS,
  MASTER_MACHINE_LIST,
} from '../data/machinery';

type DeptId = (typeof DEPARTMENT_TABS)[number]['id'];

export const MachineryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DeptId>('pcd');

  const machines = DEPARTMENT_MACHINES.filter((m) => m.department === activeTab);

  return (
    <div className="py-10 lg:py-14">
      <div className="container-x">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b4423]">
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
                  ? 'bg-[#6b4423] text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {tab.id === 'quality' ? (
                <Microscope className="h-4 w-4" />
              ) : (
                <Cpu className="h-4 w-4" />
              )}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Department Machines Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {machines.map((m) => (
            <div
              key={m.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#d8ccb8] bg-[#faf6ee] shadow-xs sm:flex-row"
            >
              {m.image && (
                <div className="flex h-56 w-full shrink-0 items-center justify-center bg-slate-100 sm:h-auto sm:w-52">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  {m.make && (
                    <span className="inline-block rounded-md bg-[#f4ede0] px-2 py-0.5 text-[11px] font-bold text-[#6b4423]">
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
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6b4423]" />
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
        <div className="mt-14 rounded-2xl border border-[#d8ccb8] bg-[#faf6ee] p-6 shadow-xs sm:p-8">
          <div className="mb-6 flex items-center gap-2.5">
            <Factory className="h-6 w-6 text-[#6b4423]" />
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
                className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-800"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#6b4423] text-[10px] font-bold text-white">
                  {idx + 1}
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
