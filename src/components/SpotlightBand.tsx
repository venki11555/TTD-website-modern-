"use client";
import { assetPath } from "@/lib/assetPath";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Bell,
  ChevronRight,
  Video,
  Play,
  Clock,
} from "lucide-react";
import { UPDATES_ROWS, PortalLinkItem } from "@/data/portalData";

interface SpotlightBandProps {
  onSelectLink: (item: PortalLinkItem) => void;
  onJumpToUpdates: () => void;
  onJumpToSchedule: () => void;
  onOpenLiveDarshan: () => void;
}

export default function SpotlightBand({
  onSelectLink,
  onJumpToUpdates,
  onJumpToSchedule,
  onOpenLiveDarshan,
}: SpotlightBandProps) {
  const topSpotlightUpdates = UPDATES_ROWS.filter(
    (r) => r.category === "updates"
  ).slice(0, 4);

  return (
    <section
      aria-label="Lord Sri Venkateswara, Latest Bulletins and Live Darshan"
      className="w-full bg-white py-9 sm:py-12 border-y border-[#dec6b0]"
    >
      <div className="ttd-shell">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Col 1: Authentic Sri Malayappa Swamy Utsava Murthy Photograph (tirumala.org archive) */}
          <article className="md:col-span-12 lg:col-span-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-[#fdf8f2] border border-[#dec6b0] rounded-lg p-4 sm:p-5">
            <div className="sm:col-span-5 relative aspect-[2/3] w-full max-w-[230px] mx-auto rounded-md overflow-hidden border-2 border-[#b88424]/70 shadow-sm bg-[#1a0b08]">
              <Image
                src={assetPath("/images/ttd/srinivasa-kalyanam.jpg")}
                alt="Sri Malayappa Swamy adorned with garlands — Official tirumala.org photograph"
                fill
                sizes="(max-width: 640px) 230px, 220px"
                className="object-cover object-top"
              />
            </div>

            <div className="sm:col-span-7 space-y-3">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold leading-tight text-[#7b0406]">
                  Lord Sri Venkateswara
                </h2>
                <div className="w-24 h-[2px] bg-[#c74a02] mt-2" />
              </div>

              <p className="text-xs sm:text-[13px] text-[#3f3126] leading-relaxed">
                The presiding deity of Tirumala hilltop Ananda Nilayam blesses
                pilgrims worldwide. View authentic temple legend, Nitya
                Kainkaryam timings, and pilgrim guidelines.
              </p>

              <div className="bg-white border border-[#dec6b0] rounded px-3 py-2 text-[11.5px] font-medium text-[#524134] flex items-center gap-2 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#c74a02] shrink-0" />
                <span>Daily Sevas · 02:30 – 00:45 hrs</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                <button
                  type="button"
                  onClick={() =>
                    onSelectLink({
                      title: "Sri Venkateswara Swamy Temple — Tirumala Legend",
                      badge: "Temple Heritage",
                      summary:
                        "Situated atop the Seven Hills (Seshachalam) of Tirumala, the sacred Ananda Nilayam is one of the most revered pilgrimage centers in the world.",
                      officialUrl: "https://www.tirumala.org/TempleLegend.aspx",
                      details: [
                        "Administered by Tirumala Tirupati Devasthanams (TTD), serving lakhs of devotees daily with free Annaprasadam, Sarvadarshan, and Arjitha Sevas.",
                        "Daily worship begins at 02:30 hrs with Suprabhatam and concludes with Ekanta Seva at midnight.",
                      ],
                    })
                  }
                  className="min-h-[40px] inline-flex items-center gap-1.5 bg-[#7b0406] hover:bg-[#5e0304] text-white font-semibold text-xs px-4 py-2 rounded transition-colors cursor-pointer"
                >
                  <span>Temple Legend</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={onJumpToSchedule}
                  className="min-h-[40px] inline-flex items-center gap-1 text-xs font-bold text-[#c74a02] hover:underline px-2 cursor-pointer"
                >
                  <span>Day Schedules</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </article>

          {/* Col 2: Quick Circulars Card */}
          <article className="md:col-span-7 lg:col-span-4 bg-[#fdf8f2] border border-[#dec6b0] rounded-lg overflow-hidden flex flex-col justify-between">
            <div>
              <div className="bg-[#c74a02] text-white px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  <h2 className="font-bold text-sm uppercase tracking-wide">
                    Recent Circulars
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onJumpToUpdates}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#ffe8cc] hover:text-white cursor-pointer"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <ul className="divide-y divide-[#ebd7c4] p-2">
                {topSpotlightUpdates.map((row) => (
                  <li key={row.sno}>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLink({
                          title: `Circular #${row.sno} — Latest Update`,
                          badge: row.date || "tirumala.org",
                          summary: row.title,
                          officialUrl: row.officialUrl,
                          details: [
                            row.summary || row.title,
                            `Department: ${row.department || "TTD Administration"}`,
                          ],
                        })
                      }
                      className="w-full py-2.5 px-2 flex items-start justify-between gap-2 text-left group hover:bg-white rounded cursor-pointer transition-colors"
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <span className="text-[#c74a02] font-bold text-sm leading-snug shrink-0">
                          »
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#1c140e] group-hover:text-[#7b0406] line-clamp-2 leading-snug">
                            {row.title}
                          </p>
                          {row.date && (
                            <span className="text-[10.5px] text-[#524134] tabular-nums">
                              {row.date}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0 mt-0.5">
                        <span className="text-[10px] font-bold bg-[#a40609] text-white px-1.5 py-0.5 rounded-[3px]">
                          New
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#524134] group-hover:text-[#7b0406]" />
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Col 3: Live from Tirumala SVBC Broadcast Card (Real Official temple-night.jpg) */}
          <article className="md:col-span-5 lg:col-span-3 bg-[#fdf8f2] border border-[#dec6b0] rounded-lg overflow-hidden flex flex-col justify-between">
            <div className="bg-[#7b0406] text-white px-4 py-2.5 flex items-center gap-2">
              <Video className="w-4 h-4 text-[#f5dfb1]" />
              <h2 className="font-bold text-sm uppercase tracking-wide">
                Live from Tirumala
              </h2>
            </div>

            <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
              <button
                type="button"
                onClick={onOpenLiveDarshan}
                className="group relative aspect-[3/2] w-full rounded overflow-hidden bg-[#0a142d] border border-[#dec6b0] text-left cursor-pointer"
              >
                <Image
                  src={assetPath("/images/ttd/temple-night.jpg")}
                  alt="Illuminated Sri Vari Temple Complex — SVBC Broadcast"
                  fill
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <span className="absolute top-2 right-2 inline-flex items-center gap-1 bg-[#b91c1c] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  LIVE SVBC
                </span>

                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-11 h-11 rounded-full bg-white/90 group-hover:bg-[#dfb15b] text-[#1c140e] flex items-center justify-center shadow-lg transition-colors">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </span>
                </span>

                <div className="absolute bottom-2 left-2.5 right-2.5 text-white text-xs font-semibold">
                  Sri Venkateswara Bhakthi Channel
                </div>
              </button>

              <p className="text-[11px] text-[#524134] leading-relaxed">
                Watch live Nitya Kainkaryams, Brahmotsavams, and daily temple
                broadcasts directly on SVBC TTD.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
