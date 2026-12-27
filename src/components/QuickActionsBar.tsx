"use client";
import { assetPath } from "@/lib/assetPath";

import React from "react";
import Image from "next/image";
import { PhoneCall, ChevronRight, ArrowUpRight } from "lucide-react";
import { QUICK_ACTIONS, PortalLinkItem } from "@/data/portalData";

interface QuickActionsBarProps {
  onSelectLink: (item: PortalLinkItem) => void;
}

export default function QuickActionsBar({
  onSelectLink,
}: QuickActionsBarProps) {
  const literaryGroup1 = QUICK_ACTIONS.literaryAndDharmic.slice(0, 3);
  const literaryGroup2 = QUICK_ACTIONS.literaryAndDharmic.slice(3, 6);

  return (
    <section
      aria-label="Official TTD Quick Links and Online Services"
      className="w-full bg-[#f9f5ef] pt-7 pb-4"
    >
      <div className="ttd-shell">
        {/* Authentic 4-Column Quick Service Row matching tirumala.org */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {/* Col 1: Srivari Seva Services & 24x7 Call Center */}
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onSelectLink(QUICK_ACTIONS.srivariSeva)}
              className="w-full bg-gradient-to-r from-[#d85408] to-[#b53004] hover:brightness-105 text-white border border-[#962602] rounded-md px-4 py-3 text-left flex items-center justify-between gap-2 shadow-xs cursor-pointer transition-all"
            >
              <div>
                <div className="font-bold text-sm tracking-wide">
                  » Srivari Seva Services
                </div>
                <div className="text-[11px] text-[#ffe8cc] mt-0.5">
                  Voluntary Service Registration
                </div>
              </div>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onSelectLink(QUICK_ACTIONS.callCenter)}
              className="w-full bg-gradient-to-r from-[#e5680b] to-[#c43e05] hover:brightness-105 text-white border border-[#962602] rounded-md px-4 py-3 flex items-center justify-between gap-3 shadow-xs cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-white text-[#c43e05] flex items-center justify-center shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </span>
                <div className="text-left">
                  <div className="text-xs font-semibold text-[#ffe8cc] flex items-center gap-1.5">
                    <span>Call Center</span>
                    <span className="px-1.5 py-0.2 rounded-full border border-white/70 text-[10px] font-bold">
                      24/7
                    </span>
                  </div>
                  <div className="font-mono text-lg font-extrabold leading-tight tracking-wide tabular-nums">
                    155257
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          {/* Col 2: Online Booking + Literary Classics */}
          <div className="bg-white border border-[#dec6b0] rounded-md overflow-hidden shadow-xs flex flex-col">
            <button
              type="button"
              onClick={() => onSelectLink(QUICK_ACTIONS.onlineBooking)}
              className="w-full bg-gradient-to-r from-[#e5680b] to-[#c43e05] hover:brightness-105 text-white px-4 py-2 text-left flex items-center justify-between font-bold text-sm cursor-pointer transition-all"
            >
              <span>Online Booking</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>
            <ul className="divide-y divide-[#f2e2d2] bg-[#fdf7f0] flex-1">
              {literaryGroup1.map((item) => (
                <li key={item.title}>
                  <button
                    type="button"
                    onClick={() => onSelectLink(item)}
                    className="w-full px-3.5 py-2 text-left text-xs font-semibold text-[#7b1408] hover:bg-[#e5874f]/20 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                  >
                    <span className="truncate">▪ {item.title}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#c74a02] shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Hindu Dharma Prachara Parishad, ePublications & Recording Project */}
          <div className="bg-white border border-[#dec6b0] rounded-md overflow-hidden shadow-xs flex flex-col">
            <div className="bg-[#a40609] text-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider">
              Dharmic &amp; Cultural Archives
            </div>
            <ul className="divide-y divide-[#f2e2d2] bg-[#fdf7f0] flex-1 flex flex-col justify-between">
              {literaryGroup2.map((item) => (
                <li key={item.title} className="flex-1 flex">
                  <button
                    type="button"
                    onClick={() => onSelectLink(item)}
                    className="w-full px-3.5 py-2 text-left text-xs font-semibold text-[#7b1408] hover:bg-[#e5874f]/20 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                  >
                    <span className="truncate">▪ {item.title}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#c74a02] shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Panchagavya Banner + SRIVANI Trust Real Image Card */}
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onSelectLink(QUICK_ACTIONS.panchagavyaBanner)}
              className="w-full bg-gradient-to-r from-[#d85408] to-[#b53004] hover:brightness-105 text-white border border-[#962602] rounded-md px-4 py-2.5 text-center font-bold text-xs sm:text-sm tracking-wide shadow-xs cursor-pointer transition-all"
            >
              PANCHAGAVYA PRODUCTS
            </button>

            <button
              type="button"
              onClick={() => onSelectLink(QUICK_ACTIONS.srivaniBanner)}
              className="relative flex-1 min-h-[72px] w-full rounded-md overflow-hidden border border-[#962602] shadow-xs group cursor-pointer text-left"
            >
              <Image
                src={assetPath("/images/ttd/srivani-temple.jpg")}
                alt="SRIVANI Trust Temple Endowment"
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#8b180c]/88 via-[#8b180c]/65 to-transparent flex items-center justify-between px-4">
                <div>
                  <div className="font-bold text-base text-white tracking-wider">
                    SRIVANI TRUST
                  </div>
                  <div className="text-[11px] text-[#ffe5b4]">
                    Temple Nirmanam &amp; 80(G) Privileges
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#ffd78a]" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
