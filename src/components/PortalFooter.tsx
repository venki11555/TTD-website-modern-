"use client";
import { assetPath } from "@/lib/assetPath";

import React from "react";
import Image from "next/image";
import { PhoneCall, Users, Eye, MessageSquareHeart, ShieldAlert } from "lucide-react";
import {
  FOOTER_OTHER_LINKS_COL1,
  FOOTER_OTHER_LINKS_COL2,
  FOOTER_INFO_LINKS,
  QUICK_ACTIONS,
  PortalLinkItem,
} from "@/data/portalData";

interface PortalFooterProps {
  visitorStats: { total: string; today: string };
  onSelectLink: (item: PortalLinkItem) => void;
  onOpenFeedback: () => void;
  onGoHome: () => void;
}

export default function PortalFooter({
  visitorStats,
  onSelectLink,
  onOpenFeedback,
  onGoHome,
}: PortalFooterProps) {
  const handleFooterLink = (label: string, url: string) => {
    if (label === "Home") {
      onGoHome();
      return;
    }
    onSelectLink({
      title: label,
      badge: "TTD Directory",
      summary: `Official TTD resource page for ${label}.`,
      officialUrl: url,
      details: [
        `The "${label}" section provides pilgrim guidelines, media archives, and official TTD information.`,
        "Dial 155257 (24×7 Call Center) or email helpdesk.ttd@tirumala.org for assistance.",
      ],
    });
  };

  return (
    <footer className="ttd-official-footer text-white border-t-4 border-[#e5680b] mt-auto">
      <div className="ttd-shell pt-10 pb-8">
        {/* Official Pilgrim Advisory Strip */}
        <div className="bg-black/30 border border-[#f5dfb1]/35 rounded-md p-4 sm:px-5 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-[#ffd78a] shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs text-[#fff4e2] leading-relaxed">
              <strong>Official Pilgrim Notice:</strong> Book Darshan, Seva &amp;
              Accommodation exclusively through{" "}
              <a
                href="https://ttdevasthanams.ap.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ffd78a] underline font-bold"
              >
                ttdevasthanams.ap.gov.in
              </a>{" "}
              or the official TTD mobile app to avoid unauthorized agents.
            </p>
          </div>
          <div className="text-xs font-mono font-bold text-[#ffd78a] shrink-0 tabular-nums">
            155257 | 0877-2233333 | 0877-2277777
          </div>
        </div>

        {/* Authentic tirumala.org Footer Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/25">
          {/* Brand & Administrative Contact */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-full p-0.5 ring-1 ring-[#ffd78a] shrink-0">
                <Image
                  src={assetPath("/images/ttd/TTD-Logo.png")}
                  alt="Tirumala Tirupati Devasthanams Emblem"
                  width={42}
                  height={38}
                  className="w-10 h-9 object-contain"
                />
              </div>
              <div>
                <div
                  className="font-bold text-[#ffd78a] text-sm leading-snug"
                  lang="te"
                >
                  తిరుమల తిరుపతి దేవస్థానములు
                </div>
                <div className="font-serif text-base font-bold text-white">
                  Tirumala Tirupati Devasthanams
                </div>
              </div>
            </div>

            <p className="text-xs text-[#fff0db] leading-relaxed max-w-sm">
              TTD Administrative Building, K.T. Road, Tirupati – 517 501, Andhra
              Pradesh, India. Helpdesk: helpdesk.ttd@tirumala.org
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onSelectLink(QUICK_ACTIONS.callCenter)}
                className="min-h-[38px] inline-flex items-center gap-1.5 bg-black/30 hover:bg-black/45 border border-[#ffd78a]/50 text-[#ffd78a] text-xs font-bold px-3.5 py-1.5 rounded transition-colors cursor-pointer tabular-nums"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>24×7 Helpline: 155257</span>
              </button>

              <button
                type="button"
                onClick={onOpenFeedback}
                className="min-h-[38px] inline-flex items-center gap-1.5 bg-white hover:bg-[#ffe8c2] text-[#7b0406] text-xs font-bold px-3.5 py-1.5 rounded transition-colors cursor-pointer"
              >
                <MessageSquareHeart className="w-3.5 h-3.5" />
                <span>Feedback</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white pb-1.5 mb-3 border-b border-white/60 inline-block">
              Other Links :
            </h3>
            <ul className="space-y-1.5">
              {FOOTER_OTHER_LINKS_COL1.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => handleFooterLink(link.label, link.url)}
                    className="text-xs text-[#fff6ea] hover:text-[#ffd78a] hover:underline text-left cursor-pointer flex items-center gap-1.5"
                  >
                    <span className="text-[10px]">•</span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white pb-1.5 mb-3 border-b border-white/60 inline-block">
              Dharmic &amp; Archives :
            </h3>
            <ul className="space-y-1.5">
              {FOOTER_OTHER_LINKS_COL2.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => handleFooterLink(link.label, link.url)}
                    className="text-xs text-[#fff6ea] hover:text-[#ffd78a] hover:underline text-left cursor-pointer flex items-center gap-1.5"
                  >
                    <span className="text-[10px]">•</span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white pb-1.5 mb-3 border-b border-white/60 inline-block">
                Information :
              </h3>
              <ul className="space-y-1.5">
                {FOOTER_INFO_LINKS.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => handleFooterLink(link.label, link.url)}
                      className="text-xs text-[#fff6ea] hover:text-[#ffd78a] hover:underline text-left cursor-pointer flex items-center gap-1.5"
                    >
                      <span className="text-[10px]">•</span>
                      <span>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Classic Digital Visitor Counter Badges from tirumala.org */}
            <div className="bg-black/45 border border-white/25 rounded p-3 space-y-2 tabular-nums">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#ffe8c2] flex items-center gap-1 font-semibold">
                  <Users className="w-3 h-3 text-[#ffd78a]" />
                  Total Visitors
                </span>
                <span className="font-mono font-bold bg-black/70 text-white px-2 py-0.5 rounded border border-white/20">
                  {Number(visitorStats.total).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#ffe8c2] flex items-center gap-1 font-semibold">
                  <Eye className="w-3 h-3 text-[#ffd78a]" />
                  Today&apos;s Visitors
                </span>
                <span className="font-mono font-bold bg-black/70 text-[#ffd78a] px-2 py-0.5 rounded border border-white/20">
                  {Number(visitorStats.today).toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#fff0db]">
          <p>
            Copyright © 2015–2026 Tirumala Tirupati Devasthanams (TTD). All
            Rights Reserved.
          </p>
          <a
            href="https://www.tirumala.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#ffd78a] font-semibold hover:underline"
          >
            Official Reference: tirumala.org
          </a>
        </div>
      </div>
    </footer>
  );
}
