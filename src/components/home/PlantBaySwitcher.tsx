import React from 'react';
import type { PageRoute } from '../Header';
import { DEPARTMENT_MACHINES } from '../../data/machinery';

interface PlantBaySwitcherProps {
  onNavigate: (page: PageRoute) => void;
}

export const PlantBaySwitcher: React.FC<PlantBaySwitcherProps> = ({
  onNavigate,
}) => {
  return (
    <section className="border-b border-[#d8ccb8] bg-[#faf6ee] py-12">
      <div className="container-x">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#2b241d]">
            Machinery &amp; Quality Lab
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('machinery')}
            className="text-sm font-semibold text-[#6b4423] underline"
          >
            Full Machine List
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEPARTMENT_MACHINES.slice(0, 4).map((m) => (
            <div
              key={m.id}
              className="border border-[#d8ccb8] bg-[#f4ede0] p-3"
            >
              <img
                src={m.image}
                alt={m.name}
                className="h-40 w-full border border-[#e2d8c5] bg-white object-cover"
                loading="lazy"
              />
              <h3 className="mt-2.5 text-sm font-bold text-[#2b241d]">{m.name}</h3>
              <p className="text-xs text-[#6e6051]">{m.model}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
