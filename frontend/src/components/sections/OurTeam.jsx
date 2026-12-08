import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'Gershom Mpinganjira',
    image: '/images/our_team/gershom_mpinganjira.jpg',
    role: 'Head Driver — Lilongwe',
  },
  {
    id: 2,
    name: 'Imran Lupiya',
    image: '/images/our_team/imran_lupiya.jpg',
    role: 'Co-founder & Driver',
  },
  {
    id: 3,
    name: 'James Mphandauyo',
    image: '/images/our_team/james_mphandauyo.jpg',
    role: 'Co-founder & Driver',
  },
  {
    id: 4,
    name: 'Kelvin Kachepa',
    image: '/images/our_team/kelvin_kachepa.jpg',
    role: 'Head Driver — Blantyre',
  },
  {
    id: 5,
    name: 'Fortune Stewart Mkandawire',
    image: '/images/our_team/fortune_stewart_mkandawire.jpeg',
    role: 'Head Driver — Mzuzu',
  },
];

export default function OurTeam() {
  const [activeIndex, setActiveIndex] = useState(1);
  const memberRefs = useRef([]);
  const activeMember = TEAM_MEMBERS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TEAM_MEMBERS.length) % TEAM_MEMBERS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TEAM_MEMBERS.length);
  };

  useEffect(() => {
    const el = memberRefs.current[activeIndex];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeIndex]);

  return (
    <section id="team" className="py-16 sm:py-24 bg-[#d9d9d9] text-[#070c32] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="mb-10 sm:mb-14 text-left">
          <span className="inline-flex items-center gap-2 bg-[#f19e02] text-[#070c32] font-black text-xs uppercase px-5 py-2 rounded-full shadow-sm tracking-wide">
            <span>OUR TEAM</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
          </span>
        </div>

        <div className="flex items-end justify-start sm:justify-center gap-3 sm:gap-6 lg:gap-8 overflow-x-auto pb-6 pt-8 px-2 no-scrollbar snap-x snap-mandatory">
          {TEAM_MEMBERS.map((member, idx) => {
            const isActive = idx === activeIndex;

            return (
              <button
                type="button"
                key={member.id}
                ref={(el) => {
                  memberRefs.current[idx] = el;
                }}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer flex flex-col items-center flex-shrink-0 snap-center select-none transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-[#070c32] focus:ring-offset-2 focus:ring-offset-[#d9d9d9] rounded-t-full ${
                  isActive
                    ? 'scale-105 sm:scale-110 z-20 opacity-100'
                    : 'scale-90 sm:scale-95 opacity-80 hover:opacity-100 hover:scale-100'
                }`}
                style={{ width: isActive ? '220px' : '175px' }}
                aria-label={`View ${member.name}`}
              >
                <div className="relative w-full flex flex-col items-center">
                  <div
                    className={`relative w-full aspect-[3/4.2] rounded-t-full rounded-b-xl overflow-hidden transition-all duration-500 bg-gray-300 ${
                      isActive ? 'shadow-2xl ring-2 ring-[#070c32]/20' : 'shadow-lg'
                    }`}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className={`w-full h-full object-cover object-top pointer-events-none transition-all duration-500 ${
                        isActive ? 'grayscale-0' : 'grayscale'
                      }`}
                    />
                  </div>
                </div>

                <div className="text-center mt-3 sm:mt-4 flex flex-col items-center w-full px-1">
                  <h3
                    className={`font-black tracking-tight transition-colors ${
                      isActive ? 'text-base sm:text-lg text-[#070c32]' : 'text-xs sm:text-sm text-gray-700'
                    }`}
                  >
                    {member.name}
                  </h3>
                  <p
                    className={`mt-1 text-[10px] sm:text-xs font-semibold leading-snug transition-colors ${
                      isActive ? 'text-[#070c32]/80' : 'text-gray-600'
                    }`}
                  >
                    {member.role}
                  </p>
                  {isActive && (
                    <span className="mt-2 block h-[3px] w-10 rounded-full bg-[#f19e02]" aria-hidden="true" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 mt-5 pt-3 border-t border-gray-400/40 max-w-xs sm:max-w-sm mx-auto">
          <div className="flex-1 h-1 bg-gray-300 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#070c32] rounded-full transition-all duration-300"
              style={{ width: `${((activeIndex + 1) / TEAM_MEMBERS.length) * 100}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrev}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#070c32] hover:bg-[#04081e] text-white flex items-center justify-center active:scale-95 transition-transform duration-200 shadow-md"
              aria-label="Previous team member"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#f19e02] hover:bg-[#d98c00] text-[#070c32] flex items-center justify-center active:scale-95 transition-transform duration-200 shadow-md"
              aria-label="Next team member"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}