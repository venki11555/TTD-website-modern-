"use client";

import React, { useState, useEffect } from "react";
import { assetPath } from "@/lib/assetPath";
import {
  INITIAL_SSD_STATUS,
  INITIAL_DAY_SCHEDULES,
  INITIAL_VISITOR_STATS,
  TICKER_MESSAGES,
  PortalLinkItem,
  SsdStatus,
  DayScheduleEntry,
} from "@/data/portalData";
import PortalHeader from "./PortalHeader";
import HeroBannerAndTicker from "./HeroBannerAndTicker";
import QuickActionsBar from "./QuickActionsBar";
import ServiceGrid from "./ServiceGrid";
import SpotlightBand from "./SpotlightBand";
import OfficialGallerySection from "./OfficialGallerySection";
import UpdatesTable from "./UpdatesTable";
import PortalFooter from "./PortalFooter";
import PortalModals from "./PortalModals";

export default function TirumalaPortal() {
  const [selectedItem, setSelectedItem] = useState<PortalLinkItem | null>(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [liveOpen, setLiveOpen] = useState(false);
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState<number | null>(
    null
  );

  const [textScale, setTextScale] = useState<"sm" | "md" | "lg">("md");
  const [language, setLanguage] = useState("English");

  const [ssdStatus, setSsdStatus] = useState<SsdStatus>(INITIAL_SSD_STATUS);
  const [daySchedules, setDaySchedules] = useState<DayScheduleEntry[]>(
    INITIAL_DAY_SCHEDULES
  );
  const [visitorStats, setVisitorStats] = useState(INITIAL_VISITOR_STATS);
  const [flashNews, setFlashNews] = useState<string>(TICKER_MESSAGES[0]);
  const [liveSource, setLiveSource] = useState<"live" | "snapshot">("snapshot");
  const [isSyncing, setIsSyncing] = useState(false);

  // Sync A- / A / A+ root font scale
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (textScale === "md") {
      delete document.documentElement.dataset.textScale;
    } else {
      document.documentElement.dataset.textScale = textScale;
    }
  }, [textScale]);

  const applyLivePayload = (data: {
    ssd?: SsdStatus;
    visitors?: { total: string; today: string };
    flashNews?: string;
    todaySchedule?: DayScheduleEntry;
    source?: "live" | "snapshot";
  }) => {
    if (data.ssd) setSsdStatus(data.ssd);
    if (data.visitors) setVisitorStats(data.visitors);
    if (data.flashNews) setFlashNews(data.flashNews);
    if (data.todaySchedule) {
      setDaySchedules([data.todaySchedule, ...INITIAL_DAY_SCHEDULES.slice(1)]);
    }
    if (data.source === "live") setLiveSource("live");
  };

  useEffect(() => {
    let cancelled = false;
    fetch(assetPath("/api/ttd-live.json"), { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) {
          applyLivePayload(data);
        }
      })
      .catch(() => {
        // Keep initial snapshot cleanly
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleManualSync = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch(assetPath("/api/ttd-live.json"), { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        applyLivePayload(data);
      }
    } catch {
      // Keep current state
    } finally {
      setIsSyncing(false);
    }
  };

  const handleGoHome = () => {
    setSelectedItem(null);
    setFeedbackOpen(false);
    setLoginOpen(false);
    setLiveOpen(false);
    setSelectedGalleryIdx(null);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToSection = (id: string, focusId?: string) => {
    if (typeof document === "undefined") return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    if (focusId) {
      const f = document.getElementById(focusId);
      if (f) f.focus({ preventScroll: true });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f5ef] overflow-x-clip">
      <PortalHeader
        onSelectLink={setSelectedItem}
        onOpenFeedback={() => setFeedbackOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
        onGoHome={handleGoHome}
        onJumpToUpdates={() =>
          scrollToSection("latest-updates", "updates-search")
        }
        onJumpToGallery={() => scrollToSection("official-gallery")}
        textScale={textScale}
        onChangeTextScale={setTextScale}
        language={language}
        onChangeLanguage={setLanguage}
      />

      <main className="flex-1 w-full">
        <HeroBannerAndTicker
          flashNews={flashNews}
          language={language}
          onSelectLink={setSelectedItem}
          onOpenLiveDarshan={() => setLiveOpen(true)}
          onJumpToUpdates={() => scrollToSection("latest-updates")}
        />

        <QuickActionsBar onSelectLink={setSelectedItem} />

        <ServiceGrid
          ssdStatus={ssdStatus}
          liveSource={liveSource}
          isSyncing={isSyncing}
          onSyncLive={() => void handleManualSync()}
          daySchedules={daySchedules}
          onSelectLink={setSelectedItem}
          onOpenFeedback={() => setFeedbackOpen(true)}
        />

        <SpotlightBand
          onSelectLink={setSelectedItem}
          onJumpToUpdates={() => scrollToSection("latest-updates")}
          onJumpToSchedule={() => scrollToSection("daily-schedule")}
          onOpenLiveDarshan={() => setLiveOpen(true)}
        />

        <UpdatesTable onSelectLink={setSelectedItem} />

        <OfficialGallerySection
          onSelectPhoto={(idx) => setSelectedGalleryIdx(idx)}
        />
      </main>

      <PortalFooter
        visitorStats={visitorStats}
        onSelectLink={setSelectedItem}
        onOpenFeedback={() => setFeedbackOpen(true)}
        onGoHome={handleGoHome}
      />

      <PortalModals
        selectedItem={selectedItem}
        onCloseItem={() => setSelectedItem(null)}
        feedbackOpen={feedbackOpen}
        onCloseFeedback={() => setFeedbackOpen(false)}
        loginOpen={loginOpen}
        onCloseLogin={() => setLoginOpen(false)}
        liveOpen={liveOpen}
        onCloseLive={() => setLiveOpen(false)}
        selectedGalleryIdx={selectedGalleryIdx}
        onChangeGalleryIdx={(idx) => setSelectedGalleryIdx(idx)}
        onCloseGallery={() => setSelectedGalleryIdx(null)}
        ssdStatus={ssdStatus}
        daySchedule={daySchedules[0]}
      />
    </div>
  );
}
