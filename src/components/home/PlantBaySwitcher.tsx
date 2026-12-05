import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Cpu, Factory, Gauge, Microscope } from 'lucide-react';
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
  const [machineIdx, setMachineIdx] = useState(0);

  const deptMachines = DEPARTMENT_MACHINES.filter(
    (m) => m.department === activeDept
  );
  const currentMachine = deptMachines[machineIdx] || deptMachines[0];

  const handleDeptChange = (id: (typeof DEPARTMENT_TABS)[number]['id']) => {
    setActiveDept(id);
    setMachineIdx(0);
  };

  return (
    <section className="bg-[#1e2126] py-16 text-white lg:py-20">
      <div className="container-x">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#f4cb63]">
              <Factory className="h-4 w-4" />
              ₹20 Cr CNC &amp; Metrology Infrastructure
            </p>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Machinery &amp; Quality Lab Inspection
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('machinery')}
            className="text-sm font-semibold text-[#f4cb63] hover:underline"
          >
            View Complete 17-Machine Inventory →
          </button>
        </div>

        {/* Department Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {DEPARTMENT_TABS.map((tab) => {
            const active = activeDept === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleDeptChange(tab.id)}
                className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[#f4cb63] text-[#1e2126]'
                    : 'border border-white/15 bg-[#2a2d32] text-gray-300 hover:border-[#f4cb63] hover:text-white'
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

        {/* Interactive Machine Spec Gallery */}
        {currentMachine && (
          <div className="grid overflow-hidden rounded-xl border border-white/15 bg-[#2a2d32] lg:grid-cols-12">
            {currentMachine.image ? (
              <div className="relative flex h-72 items-center justify-center bg-[#181b1f] sm:h-96 lg:col-span-6">
                <img
                  src={currentMachine.image}
                  alt={currentMachine.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setMachineIdx(
                        (prev) => (prev - 1 + deptMachines.length) % deptMachines.length
                      )
                    }
                    className="rounded-md bg-[#1e2126]/90 p-2 text-white hover:bg-[#1c4e80]"
                    aria-label="Previous machine"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="rounded-md bg-[#1e2126]/90 px-2.5 py-1.5 font-['JetBrains_Mono',monospace] text-xs font-bold text-[#f4cb63]">
                    {machineIdx + 1} / {deptMachines.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setMachineIdx((prev) => (prev + 1) % deptMachines.length)
                    }
                    className="rounded-md bg-[#1e2126]/90 p-2 text-white hover:bg-[#1c4e80]"
                    aria-label="Next machine"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-between border-b border-white/10 bg-[#181b1f] p-8 text-center lg:col-span-6 lg:border-b-0 lg:border-r">
                <div className="my-auto space-y-2">
                  <Cpu className="mx-auto h-10 w-10 text-[#f4cb63]/60" />
                  <p className="text-sm font-bold text-white">{currentMachine.name}</p>
                  <p className="text-xs text-gray-400">
                    Technical specification entry from MAT-CUT Profile
                  </p>
                </div>
                <div className="flex items-center gap-1.5 self-end">
                  <button
                    type="button"
                    onClick={() =>
                      setMachineIdx(
                        (prev) => (prev - 1 + deptMachines.length) % deptMachines.length
                      )
                    }
                    className="rounded-md bg-[#2a2d32] p-2 text-white hover:bg-[#1c4e80]"
                    aria-label="Previous machine"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="rounded-md bg-[#2a2d32] px-2.5 py-1.5 font-['JetBrains_Mono',monospace] text-xs font-bold text-[#f4cb63]">
                    {machineIdx + 1} / {deptMachines.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setMachineIdx((prev) => (prev + 1) % deptMachines.length)
                    }
                    className="rounded-md bg-[#2a2d32] p-2 text-white hover:bg-[#1c4e80]"
                    aria-label="Next machine"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                {currentMachine.make && (
                  <span className="inline-block rounded bg-[#1c4e80] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#f4cb63]">
                    {currentMachine.make}
                  </span>
                )}
                <h3 className="mt-3 text-2xl font-extrabold text-white">
                  {currentMachine.name}
                </h3>
                <p className="mt-1 font-['JetBrains_Mono',monospace] text-xs text-[#f4cb63]">
                  {currentMachine.model}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-gray-200">
                  {currentMachine.specs.map((sp, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Gauge className="mt-0.5 h-4 w-4 shrink-0 text-[#f4cb63]" />
                      <span>{sp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Thumbnails / Machine Switcher */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {deptMachines.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMachineIdx(idx)}
                    className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                      idx === machineIdx
                        ? 'bg-[#1c4e80] text-white'
                        : 'bg-[#1e2126] text-gray-400 hover:text-white'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
