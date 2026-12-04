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
    <section className="border-y border-[#b8bec5] bg-[#eceef1] py-16 lg:py-20">
      <div className="container-x">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#1c4e80]">
              <Factory className="h-4 w-4" />
              ₹20 Cr Infrastructure · 1,750 sq.mtr / 28,500 sq.ft RCC
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Inside Our Production &amp; Metrology Bays
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('machinery')}
            className="text-sm font-semibold text-[#1c4e80] hover:text-[#153b61]"
          >
            View all 17+ machines →
          </button>
        </div>

        <div className="mb-8 flex flex-wrap gap-2 border-b border-gray-200 pb-4">
          {DEPARTMENT_TABS.map((tab) => {
            const active = activeDept === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDept(tab.id)}
                className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? 'bg-[#1c4e80] text-white shadow-sm'
                    : 'border border-gray-200 bg-[#f3f4f6] text-gray-700 hover:border-[#1c4e80] hover:text-[#1c4e80]'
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

        <div className="grid gap-6 md:grid-cols-2">
          {deptMachines.slice(0, 4).map((m) => (
            <div
              key={m.id}
              className="animate-fade-in flex flex-col overflow-hidden rounded-xl border border-[#b8bec5] bg-[#dfe3e8] sm:flex-row"
            >
              <div className="h-48 w-full shrink-0 bg-white sm:h-auto sm:w-48">
                <img
                  src={m.image}
                  alt={m.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-5">
                {m.make && (
                  <span className="w-fit rounded bg-[#eef4fa] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1c4e80]">
                    {m.make}
                  </span>
                )}
                <h3 className="mt-1.5 text-base font-extrabold text-gray-900">
                  {m.name}
                </h3>
                <p className="text-xs font-semibold text-gray-500">{m.model}</p>
                <ul className="mt-3 space-y-1 text-xs text-gray-700">
                  {m.specs.slice(0, 3).map((sp, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Gauge className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1c4e80]" />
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
