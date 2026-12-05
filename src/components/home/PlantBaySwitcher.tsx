import React, { useState } from 'react';
import { Cpu, Factory, Gauge, Microscope } from 'lucide-react';
import type { PageRoute } from '../Header';
import { DEPARTMENT_MACHINES, DEPARTMENT_TABS } from '../../data/machinery';

interface PlantBaySwitcherProps {
  onNavigate: (page: PageRoute) => void;
}

export const PlantBaySwitcher: React.FC<PlantBaySwitcherProps> = ({
  onNavigate,
}) => {
  const [activeDept, setActiveDept] =
    useState<(typeof DEPARTMENT_TABS)[number]['id']>('pcd');

  const deptMachines = DEPARTMENT_MACHINES.filter(
    (m) => m.department === activeDept
  );

  return (
    <section className="bg-[#1c4e80] py-16 text-white lg:py-20">
      <div className="container-x">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#f4cb63]">
              <Factory className="h-4 w-4" />
              ₹20 Cr Plant Infrastructure · 28,500 sq.ft RCC
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight">
              Machinery &amp; Quality Control Lab
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('machinery')}
            className="text-sm font-bold text-[#f4cb63] hover:underline"
          >
            Inspect Full 17-Machine List →
          </button>
        </div>

        {/* Department Selector Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {DEPARTMENT_TABS.map((tab) => {
            const active = activeDept === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDept(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#f4cb63] text-[#1e2126]'
                    : 'border border-white/25 bg-white/5 text-white hover:bg-white/15'
                }`}
              >
                {tab.id === 'quality' ? (
                  <Microscope className="h-4 w-4" />
                ) : (
                  <Cpu className="h-4 w-4" />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Clean 2-Column Editorial Machine Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {deptMachines.slice(0, 4).map((m) => (
            <div
              key={m.id}
              className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#153b61] sm:flex-row"
            >
              <div className="h-48 w-full shrink-0 bg-[#1e2126] sm:h-auto sm:w-48">
                <img
                  src={m.image}
                  alt={m.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-5">
                {m.make && (
                  <span className="w-fit text-[10px] font-bold uppercase tracking-widest text-[#f4cb63]">
                    {m.make}
                  </span>
                )}
                <h3 className="mt-1 text-lg font-extrabold text-white">
                  {m.name}
                </h3>
                <p className="text-xs text-blue-200">{m.model}</p>
                <ul className="mt-3 space-y-1 text-xs text-blue-100/90">
                  {m.specs.slice(0, 3).map((sp, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Gauge className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f4cb63]" />
                      <span>{sp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
