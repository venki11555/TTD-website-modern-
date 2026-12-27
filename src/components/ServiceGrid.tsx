"use client";
import { assetPath } from "@/lib/assetPath";

import React, { useState } from "react";
import Image from "next/image";
import {
  ChevronRight,
  MapPin,
  RefreshCw,
  PhoneCall,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import {
  CORE_SERVICES,
  INITIATIVE_CARDS,
  PANCHAGAVYA_FULL_CATALOG,
  SSD_COUNTERS,
  QUICK_ACTIONS,
  PortalLinkItem,
  DayScheduleEntry,
  SsdStatus,
} from "@/data/portalData";

interface ServiceGridProps {
  ssdStatus: SsdStatus;
  liveSource: "live" | "snapshot";
  isSyncing: boolean;
  onSyncLive: () => void;
  daySchedules: DayScheduleEntry[];
  onSelectLink: (item: PortalLinkItem) => void;
  onOpenFeedback: () => void;
}

const PERIOD_FILTERS = [
  "All",
  "Dawn",
  "Morning",
  "Afternoon",
  "Evening",
  "Night",
] as const;

export default function ServiceGrid({
  ssdStatus,
  liveSource,
  isSyncing,
  onSyncLive,
  daySchedules,
  onSelectLink,
  onOpenFeedback,
}: ServiceGridProps) {
  const [showCounters, setShowCounters] = useState(false);
  const [scheduleIdx, setScheduleIdx] = useState(0);
  const [periodFilter, setPeriodFilter] =
    useState<(typeof PERIOD_FILTERS)[number]>("All");
  const [activePanchagavyaIdx, setActivePanchagavyaIdx] = useState(0);

  const sevasCard = CORE_SERVICES.find((c) => c.id === "sevas")!;
  const darshanCard = CORE_SERVICES.find((c) => c.id === "darshan")!;
  const accommodationCard = CORE_SERVICES.find((c) => c.id === "accommodation")!;

  const panchagavyaCard = INITIATIVE_CARDS.find((c) => c.id === "panchagavya")!;
  const trustsCard = INITIATIVE_CARDS.find((c) => c.id === "schemes-trusts")!;
  const socialCard = INITIATIVE_CARDS.find((c) => c.id === "social-service")!;

  const currentSchedule = daySchedules[scheduleIdx] || daySchedules[0];
  const filteredSlots =
    periodFilter === "All"
      ? currentSchedule.slots
      : currentSchedule.slots.filter((s) => s.period === periodFilter);

  const activePanchagavyaProduct =
    PANCHAGAVYA_FULL_CATALOG[activePanchagavyaIdx] ||
    PANCHAGAVYA_FULL_CATALOG[0];

  return (
    <>
      {/* Main Official tirumala.org Dual 4-Column Service Matrix */}
      <section
        aria-label="Official TTD Portal Services Matrix"
        className="w-full bg-[#f9f5ef] py-5 sm:py-8"
      >
        <div className="ttd-shell space-y-6">
          {/* ROW 1: SEVAS | DARSHAN | ACCOMMODATION | TIRUMALA UPDATES (Slotted Sarva Darshan) */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
            {/* Block 1: SEVAS */}
            <article className="bg-[#f7e8e0]/65 border border-[#cfa88c] rounded-md overflow-hidden shadow-xs flex flex-col">
              <div className="bg-gradient-to-b from-[#d35308] to-[#b53703] text-white text-center font-bold text-sm tracking-wider uppercase py-2 px-3 border-b border-[#922502]">
                {sevasCard.title}
              </div>

              <div className="relative aspect-[16/9] w-full bg-[#240a06] border-b border-[#cfa88c]">
                <Image
                  src={sevasCard.image}
                  alt={sevasCard.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover object-top"
                />
              </div>

              <ul className="divide-y divide-[#ebd3c2] p-2 flex-1">
                {sevasCard.links.map((link) => (
                  <li key={link.title}>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLink({ ...link, badge: sevasCard.title })
                      }
                      className="w-full min-h-[38px] px-2.5 py-2 text-left text-[13px] font-medium text-[#1c140e] hover:bg-[#c74a02] hover:text-white rounded transition-colors flex items-center justify-between gap-2 group cursor-pointer"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-xs bg-[#e5680b] group-hover:bg-white shrink-0" />
                        <span className="truncate">{link.title}</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </article>

            {/* Block 2: DARSHAN */}
            <article className="bg-[#f7e8e0]/65 border border-[#cfa88c] rounded-md overflow-hidden shadow-xs flex flex-col">
              <div className="bg-gradient-to-b from-[#d35308] to-[#b53703] text-white text-center font-bold text-sm tracking-wider uppercase py-2 px-3 border-b border-[#922502]">
                {darshanCard.title}
              </div>

              <div className="relative aspect-[16/9] w-full bg-[#1a1815] border-b border-[#cfa88c]">
                <Image
                  src={darshanCard.image}
                  alt={darshanCard.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>

              <ul className="divide-y divide-[#ebd3c2] p-2 flex-1">
                {darshanCard.links.map((link) => (
                  <li key={link.title}>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLink({ ...link, badge: darshanCard.title })
                      }
                      className="w-full min-h-[38px] px-2.5 py-2 text-left text-[13px] font-medium text-[#1c140e] hover:bg-[#c74a02] hover:text-white rounded transition-colors flex items-center justify-between gap-2 group cursor-pointer"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-xs bg-[#e5680b] group-hover:bg-white shrink-0" />
                        <span className="leading-snug">{link.title}</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </article>

            {/* Block 3: ACCOMMODATION */}
            <article className="bg-[#f7e8e0]/65 border border-[#cfa88c] rounded-md overflow-hidden shadow-xs flex flex-col">
              <div className="bg-gradient-to-b from-[#d35308] to-[#b53703] text-white text-center font-bold text-sm tracking-wider uppercase py-2 px-3 border-b border-[#922502]">
                {accommodationCard.title}
              </div>

              <div className="relative aspect-[16/9] w-full bg-[#e6dfd7] border-b border-[#cfa88c]">
                <Image
                  src={accommodationCard.image}
                  alt={accommodationCard.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>

              <ul className="divide-y divide-[#ebd3c2] p-2 flex-1">
                {accommodationCard.links.map((link) => (
                  <li key={link.title}>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLink({
                          ...link,
                          badge: accommodationCard.title,
                        })
                      }
                      className="w-full min-h-[38px] px-2.5 py-2 text-left text-[13px] font-medium text-[#1c140e] hover:bg-[#c74a02] hover:text-white rounded transition-colors flex items-center justify-between gap-2 group cursor-pointer"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-xs bg-[#e5680b] group-hover:bg-white shrink-0" />
                        <span className="truncate">{link.title}</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </article>

            {/* Block 4: TIRUMALA UPDATES (Slotted Sarva Darshan Live Telemetry) */}
            <article className="bg-[#f7e8e0]/80 border border-[#cfa88c] rounded-md overflow-hidden shadow-xs flex flex-col">
              <div className="bg-gradient-to-b from-[#d35308] to-[#b53703] text-white text-center font-bold text-sm tracking-wider uppercase py-2 px-3 border-b border-[#922502]">
                TIRUMALA UPDATES
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between border-b border-[#7d7570]/60 pb-2">
                    <span className="font-bold text-sm text-[#c40000]">
                      Slotted Sarva Darshan
                    </span>
                    <button
                      type="button"
                      onClick={onSyncLive}
                      disabled={isSyncing}
                      className="inline-flex items-center gap-1 text-[10.5px] font-bold px-2 py-0.5 rounded bg-white border border-[#cfa88c] text-[#7b0406] hover:bg-[#c74a02] hover:text-white cursor-pointer disabled:opacity-60 transition-colors"
                      title="Sync latest status from tirumala.org"
                    >
                      <RefreshCw
                        className={`w-3 h-3 ${isSyncing ? "animate-spin" : ""}`}
                      />
                      <span>
                        {liveSource === "live" ? "Live Sync" : "Sync"}
                      </span>
                    </button>
                  </div>

                  <div className="bg-white/85 border border-[#dfc8b4] rounded p-3 space-y-1.5 text-xs tabular-nums">
                    <div>
                      <span className="font-bold text-[#1c140e]">
                        Running Slot:{" "}
                      </span>
                      <span className="font-extrabold text-[#d93d00]">
                        {ssdStatus.runningSlot} on {ssdStatus.date}
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-[#1c140e]">
                        Balance tickets for {ssdStatus.date}:{" "}
                      </span>
                      <span className="font-extrabold text-[#d93d00]">
                        {ssdStatus.balanceTickets}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-[#2d2219] leading-relaxed pt-1">
                      Note: {ssdStatus.note}
                    </p>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setShowCounters((prev) => !prev)}
                    aria-expanded={showCounters}
                    className="w-full min-h-[38px] bg-white hover:bg-[#7b0406] hover:text-white border border-[#b88424] text-[#7b0406] text-xs font-bold rounded px-3 py-1.5 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>
                      {showCounters
                        ? "Hide Tirupati SSD Counters"
                        : "View 3 Tirupati SSD Counters"}
                    </span>
                  </button>

                  {showCounters && (
                    <div className="mt-2 space-y-1.5 animate-ttd-fade">
                      {SSD_COUNTERS.map((counter) => (
                        <div
                          key={counter.name}
                          className="bg-white border border-[#dec6b0] rounded px-2.5 py-1.5 text-[11px]"
                        >
                          <div className="font-bold text-[#7b0406]">
                            {counter.name}
                          </div>
                          <div className="text-[#524134]">
                            {counter.location}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          </div>

          {/* ROW 2: PANCHAGAVYA PRODUCTS | SCHEMES/TRUSTS | SOCIAL SERVICE | DAY SCHEDULES */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
            {/* Block 5: PANCHAGAVYA PRODUCTS */}
            <article className="bg-[#f7e8e0]/65 border border-[#cfa88c] rounded-md overflow-hidden shadow-xs flex flex-col">
              <div className="bg-gradient-to-b from-[#d35308] to-[#b53703] text-white text-center font-bold text-sm tracking-wider uppercase py-2 px-3 border-b border-[#922502]">
                {panchagavyaCard.title}
              </div>

              <div className="relative w-full aspect-[15/5] bg-white border-b border-[#cfa88c]">
                <Image
                  src={panchagavyaCard.image}
                  alt={panchagavyaCard.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-contain object-center p-1"
                />
              </div>

              <div className="p-2 flex-1 flex flex-col justify-between">
                <ul className="divide-y divide-[#ebd3c2]">
                  {panchagavyaCard.links.map((link) => (
                    <li key={link.title}>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectLink({ ...link, badge: "Namami Govinda" })
                        }
                        className="w-full min-h-[36px] px-2.5 py-1.5 text-left text-[13px] font-medium text-[#1c140e] hover:bg-[#c74a02] hover:text-white rounded transition-colors flex items-center justify-between gap-2 group cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-xs bg-[#e5680b] group-hover:bg-white shrink-0" />
                          <span>{link.title}</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>

                {panchagavyaCard.moreLink && (
                  <div className="pt-2 px-2 text-right border-t border-[#ebd3c2]">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLink({
                          ...panchagavyaCard.moreLink!,
                          badge: "Namami Govinda",
                        })
                      }
                      className="text-xs font-bold text-[#7b0406] hover:text-[#c74a02] hover:underline cursor-pointer"
                    >
                      more...
                    </button>
                  </div>
                )}
              </div>
            </article>

            {/* Block 6: SCHEMES / TRUSTS */}
            <article className="bg-[#f7e8e0]/65 border border-[#cfa88c] rounded-md overflow-hidden shadow-xs flex flex-col">
              <div className="bg-gradient-to-b from-[#d35308] to-[#b53703] text-white text-center font-bold text-sm tracking-wider uppercase py-2 px-3 border-b border-[#922502]">
                SCHEMES / TRUSTS
              </div>

              <div className="relative aspect-[16/9] w-full bg-[#1a1815] border-b border-[#cfa88c]">
                <Image
                  src={trustsCard.image}
                  alt={trustsCard.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="p-2 flex-1 flex flex-col justify-between">
                <ul className="divide-y divide-[#ebd3c2]">
                  {trustsCard.links.map((trust) => (
                    <li key={trust.title}>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectLink({ ...trust, badge: "TTD Trusts (80G)" })
                        }
                        className="w-full min-h-[36px] px-2.5 py-1.5 text-left text-[13px] font-medium text-[#1c140e] hover:bg-[#c74a02] hover:text-white rounded transition-colors flex items-center justify-between gap-2 group cursor-pointer"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="w-2 h-2 rounded-xs bg-[#e5680b] group-hover:bg-white shrink-0" />
                          <span className="truncate">{trust.title}</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 px-2 border-t border-[#ebd3c2] flex items-center justify-between text-xs">
                  {trustsCard.footerCenterLink && (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLink({
                          ...trustsCard.footerCenterLink!,
                          badge: "Donor Privileges",
                        })
                      }
                      className="font-bold text-[#7b0406] hover:underline cursor-pointer"
                    >
                      Privileges
                    </button>
                  )}
                  {trustsCard.moreLink && (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLink({
                          ...trustsCard.moreLink!,
                          badge: "TTD Trusts",
                        })
                      }
                      className="font-bold text-[#7b0406] hover:text-[#c74a02] hover:underline cursor-pointer ml-auto"
                    >
                      more...
                    </button>
                  )}
                </div>
              </div>
            </article>

            {/* Block 7: SOCIAL SERVICE */}
            <article className="bg-[#f7e8e0]/65 border border-[#cfa88c] rounded-md overflow-hidden shadow-xs flex flex-col">
              <div className="bg-gradient-to-b from-[#d35308] to-[#b53703] text-white text-center font-bold text-sm tracking-wider uppercase py-2 px-3 border-b border-[#922502]">
                {socialCard.title}
              </div>

              <div className="relative aspect-[16/9] w-full bg-[#1a1815] border-b border-[#cfa88c]">
                <Image
                  src={socialCard.image}
                  alt={socialCard.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="p-2 flex-1 flex flex-col justify-between">
                <ul className="divide-y divide-[#ebd3c2]">
                  {socialCard.links.map((item) => (
                    <li key={item.title}>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectLink({ ...item, badge: socialCard.title })
                        }
                        className="w-full min-h-[38px] px-2.5 py-2 text-left text-[13px] font-medium text-[#1c140e] hover:bg-[#c74a02] hover:text-white rounded transition-colors flex items-center justify-between gap-2 group cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-xs bg-[#e5680b] group-hover:bg-white shrink-0" />
                          <span>{item.title}</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>

                {socialCard.moreLink && (
                  <div className="pt-2 px-2 text-right border-t border-[#ebd3c2]">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLink({
                          ...socialCard.moreLink!,
                          badge: socialCard.title,
                        })
                      }
                      className="text-xs font-bold text-[#7b0406] hover:text-[#c74a02] hover:underline cursor-pointer"
                    >
                      more...
                    </button>
                  </div>
                )}
              </div>
            </article>

            {/* Block 8: DAY SCHEDULES (Authentic Parchment Scroll from tirumala.org) */}
            <article
              id="daily-schedule"
              className="flex flex-col rounded-md overflow-hidden border border-[#b88424] shadow-sm scroll-mt-24"
            >
              {/* Top Wooden/Brass Scroll Rod Accent */}
              <div className="h-3 bg-gradient-to-b from-[#6b3610] via-[#b88424] to-[#5a2c0c] border-b border-[#401d05]" />

              <div className="ttd-parchment-scroll p-3.5 flex-1 flex flex-col gap-2.5">
                <div className="text-center border-b border-[#a40609]/60 pb-2">
                  <h2 className="font-serif text-base font-extrabold text-[#a40609]">
                    Day Schedules
                  </h2>
                  <p className="text-xs font-bold text-[#3f1606] tabular-nums mt-0.5">
                    {currentSchedule.dateLabel}
                  </p>
                </div>

                {/* Date Switcher */}
                <div
                  role="tablist"
                  aria-label="Select schedule date"
                  className="grid grid-cols-2 gap-1 bg-[#d8b471]/45 p-0.5 rounded border border-[#b88424]/50"
                >
                  {daySchedules.map((day, idx) => {
                    const active = idx === scheduleIdx;
                    return (
                      <button
                        key={day.dateLabel}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setScheduleIdx(idx)}
                        className={`py-1 px-2 rounded text-[11px] font-bold transition-colors cursor-pointer tabular-nums ${
                          active
                            ? "bg-[#7b0406] text-white"
                            : "text-[#3f1606] hover:bg-white/40"
                        }`}
                      >
                        {day.shortLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Period Filter */}
                <div className="flex flex-wrap gap-1 justify-center">
                  {PERIOD_FILTERS.map((period) => (
                    <button
                      key={period}
                      type="button"
                      onClick={() => setPeriodFilter(period)}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold border cursor-pointer ${
                        periodFilter === period
                          ? "bg-[#a40609] text-white border-[#a40609]"
                          : "bg-white/65 text-[#4a220b] border-[#c49a52] hover:bg-white"
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>

                {/* Scrollable Ritual List */}
                <div className="max-h-[260px] overflow-y-auto pr-1 divide-y divide-[#b88424]/45">
                  {filteredSlots.map((slot) => (
                    <div
                      key={`${currentSchedule.dateLabel}-${slot.time}-${slot.activity}`}
                      className="py-1.5"
                    >
                      <div className="text-[11px] font-bold text-[#a40609] tabular-nums">
                        {slot.time}
                      </div>
                      <div className="text-[11.5px] font-semibold text-[#1c140e] leading-snug">
                        {slot.activity}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-2 border-t border-[#b88424]/45 flex items-center justify-between gap-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => onSelectLink(QUICK_ACTIONS.callCenter)}
                    className="inline-flex items-center gap-1 font-bold text-[#7b0406] hover:underline cursor-pointer tabular-nums"
                  >
                    <PhoneCall className="w-3 h-3" />
                    <span>155257</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenFeedback}
                    className="font-bold text-[#7b0406] hover:underline cursor-pointer"
                  >
                    Pilgrim Feedback →
                  </button>
                </div>
              </div>

              {/* Bottom Scroll Rod Accent */}
              <div className="h-3 bg-gradient-to-b from-[#5a2c0c] via-[#b88424] to-[#6b3610] border-t border-[#401d05]" />
            </article>
          </div>
        </div>
      </section>

      {/* Authentic Namami Govinda Panchagavya Showcase (Official Product Photo + 14-Product Catalog) */}
      <section
        aria-label="Namami Govinda Official Panchagavya Catalog"
        className="w-full bg-[#fdf8f2] py-9 sm:py-12 border-t border-[#dec6b0]"
      >
        <div className="ttd-shell space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b-2 border-[#2e5e3e]">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#2e5e3e]">
                Namami Govinda — TTD Panchagavya Products (SV Gosala)
              </h2>
              <p className="text-xs sm:text-sm text-[#524134] mt-0.5">
                14 pure herbal and indigenous cow-based products crafted by Sri
                Venkateswara Gosamrakshana Shala, Tirupati.
              </p>
            </div>
            <a
              href="https://tirupatibalaji.ap.gov.in/#/panchagavyaProducts"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2e5e3e] hover:underline shrink-0"
            >
              <span>Official Panchagavya Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white border border-[#dec6b0] rounded-lg p-4 sm:p-6 shadow-xs">
            <div className="lg:col-span-5 relative aspect-[16/9] w-full bg-[#fdf8f2] rounded border border-[#e6d2bf] overflow-hidden">
              <Image
                src={assetPath("/images/ttd/panchagavya-products.png")}
                alt="Official Namami Govinda TTD Panchagavya Products Collection"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain object-center p-2"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div
                role="tablist"
                aria-label="Select Panchagavya product"
                className="flex flex-wrap gap-1.5"
              >
                {PANCHAGAVYA_FULL_CATALOG.map((prod, idx) => {
                  const selected = activePanchagavyaIdx === idx;
                  return (
                    <button
                      key={prod.title}
                      role="tab"
                      aria-selected={selected}
                      type="button"
                      onClick={() => setActivePanchagavyaIdx(idx)}
                      className={`px-2.5 py-1 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#2e5e3e] text-white border-[#2e5e3e]"
                          : "bg-[#f9f5ef] text-[#1c140e] border-[#dec6b0] hover:border-[#2e5e3e]"
                      }`}
                    >
                      {prod.title}
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#fdf8f2] border border-[#dec6b0] rounded p-4 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#2e5e3e]">
                  Product #{activePanchagavyaIdx + 1} of 14
                </div>
                <h3 className="font-serif text-lg font-bold text-[#7b0406]">
                  {activePanchagavyaProduct.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#1c140e]">
                  {activePanchagavyaProduct.summary}
                </p>
                <p className="text-xs text-[#524134] leading-relaxed">
                  {activePanchagavyaProduct.details[0]}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2 text-xs text-[#524134]">
                  <ShieldCheck className="w-4 h-4 text-[#2e5e3e] shrink-0" />
                  <span>
                    Traditional Dress Code applies for all Temple Sevas &amp;
                    Special Entry Darshan.
                  </span>
                </div>

                {panchagavyaCard.moreLink && (
                  <button
                    type="button"
                    onClick={() =>
                      onSelectLink({
                        ...panchagavyaCard.moreLink!,
                        badge: "Namami Govinda",
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7b0406] hover:text-[#c74a02] cursor-pointer"
                  >
                    <span>View Complete Product Notes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
