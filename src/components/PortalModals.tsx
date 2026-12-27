"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  X,
  CheckCircle2,
  PhoneCall,
  MessageSquareHeart,
  ExternalLink,
  User,
  Video,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  PortalLinkItem,
  SsdStatus,
  DayScheduleEntry,
  OFFICIAL_GALLERY_PHOTOS,
} from "@/data/portalData";

interface PortalModalsProps {
  selectedItem: PortalLinkItem | null;
  onCloseItem: () => void;
  feedbackOpen: boolean;
  onCloseFeedback: () => void;
  loginOpen: boolean;
  onCloseLogin: () => void;
  liveOpen: boolean;
  onCloseLive: () => void;
  selectedGalleryIdx: number | null;
  onChangeGalleryIdx: (idx: number) => void;
  onCloseGallery: () => void;
  ssdStatus: SsdStatus;
  daySchedule: DayScheduleEntry;
}

export default function PortalModals({
  selectedItem,
  onCloseItem,
  feedbackOpen,
  onCloseFeedback,
  loginOpen,
  onCloseLogin,
  liveOpen,
  onCloseLive,
  selectedGalleryIdx,
  onChangeGalleryIdx,
  onCloseGallery,
  ssdStatus,
  daySchedule,
}: PortalModalsProps) {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState({
    name: "",
    email: "",
    category: "Darshan & Queue Facilities",
    message: "",
  });
  const [loginMode, setLoginMode] = useState<"login" | "register">("login");
  const [mobileInput, setMobileInput] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);

  const isGalleryOpen =
    selectedGalleryIdx !== null &&
    selectedGalleryIdx >= 0 &&
    selectedGalleryIdx < OFFICIAL_GALLERY_PHOTOS.length;

  useEffect(() => {
    const isAnyOpen = Boolean(
      selectedItem || feedbackOpen || loginOpen || liveOpen || isGalleryOpen
    );
    if (!isAnyOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (feedbackOpen) onCloseFeedback();
        if (selectedItem) onCloseItem();
        if (loginOpen) onCloseLogin();
        if (liveOpen) onCloseLive();
        if (isGalleryOpen) onCloseGallery();
      } else if (isGalleryOpen && e.key === "ArrowLeft") {
        onChangeGalleryIdx(
          selectedGalleryIdx === 0
            ? OFFICIAL_GALLERY_PHOTOS.length - 1
            : selectedGalleryIdx! - 1
        );
      } else if (isGalleryOpen && e.key === "ArrowRight") {
        onChangeGalleryIdx(
          (selectedGalleryIdx! + 1) % OFFICIAL_GALLERY_PHOTOS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    selectedItem,
    feedbackOpen,
    loginOpen,
    liveOpen,
    isGalleryOpen,
    selectedGalleryIdx,
    onCloseItem,
    onCloseFeedback,
    onCloseLogin,
    onCloseLive,
    onCloseGallery,
    onChangeGalleryIdx,
  ]);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackSubmitted(true);
  };

  const resetAndCloseFeedback = () => {
    onCloseFeedback();
    setFeedbackSubmitted(false);
    setFeedbackForm({
      name: "",
      email: "",
      category: "Darshan & Queue Facilities",
      message: "",
    });
  };

  const closeLogin = () => {
    onCloseLogin();
    setOtpRequested(false);
    setMobileInput("");
  };

  const activePhoto = isGalleryOpen
    ? OFFICIAL_GALLERY_PHOTOS[selectedGalleryIdx!]
    : null;

  return (
    <>
      {/* High-Resolution Official Archive Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          onClick={onCloseGallery}
        >
          <div
            className="bg-[#1b0807] border border-[#dfb15b]/50 rounded-lg max-w-5xl w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl animate-ttd-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#7b0406] text-white px-5 py-3.5 flex items-center justify-between border-b border-[#dfb15b]/40 shrink-0">
              <div>
                <h2
                  id="gallery-lightbox-title"
                  className="font-serif text-base sm:text-lg font-bold text-[#ffd78a]"
                >
                  {activePhoto.title}
                </h2>
                <p className="text-[11px] text-[#fff0db]">
                  {activePhoto.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onCloseGallery}
                className="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                aria-label="Close photograph lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 bg-black flex items-center justify-center p-3 sm:p-5 overflow-hidden">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                className="max-h-[68dvh] w-auto h-auto object-contain rounded"
              />

              <button
                type="button"
                onClick={() =>
                  onChangeGalleryIdx(
                    selectedGalleryIdx === 0
                      ? OFFICIAL_GALLERY_PHOTOS.length - 1
                      : selectedGalleryIdx! - 1
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-[#7b0406] border border-[#dfb15b]/60 text-[#ffd78a] flex items-center justify-center cursor-pointer"
                aria-label="Previous gallery photograph"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onChangeGalleryIdx(
                    (selectedGalleryIdx! + 1) % OFFICIAL_GALLERY_PHOTOS.length
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/75 hover:bg-[#7b0406] border border-[#dfb15b]/60 text-[#ffd78a] flex items-center justify-center cursor-pointer"
                aria-label="Next gallery photograph"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#5a0506] px-5 py-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
              <span className="text-[#fff0db] tabular-nums">
                Photo {selectedGalleryIdx! + 1} of {OFFICIAL_GALLERY_PHOTOS.length}{" "}
                · {activePhoto.width}×{activePhoto.height}
              </span>
              <a
                href={activePhoto.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#ffd78a] hover:underline font-semibold"
              >
                <span>Open on tirumala.org</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Detail Guidelines Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portal-modal-title"
          onClick={onCloseItem}
        >
          <div
            className="bg-white border border-[#dec6b0] rounded-lg max-w-lg w-full max-h-[90dvh] flex flex-col shadow-2xl overflow-hidden animate-ttd-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#7b0406] text-white px-6 py-4 flex items-start justify-between gap-3 border-b-2 border-[#e5680b] shrink-0">
              <div>
                {selectedItem.badge && (
                  <span className="inline-block text-[10px] uppercase tracking-[0.14em] font-bold bg-[#e5680b] text-white px-2.5 py-0.5 rounded mb-1.5">
                    {selectedItem.badge}
                  </span>
                )}
                <h2
                  id="portal-modal-title"
                  className="font-serif text-base sm:text-lg font-bold leading-snug"
                >
                  {selectedItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseItem}
                className="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/15 transition-colors flex items-center justify-center cursor-pointer shrink-0"
                aria-label="Close details dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-[#1c140e] overflow-y-auto flex-1">
              <p className="text-xs sm:text-sm font-medium text-[#3f3126] bg-[#fdf7f0] border border-[#dec6b0] p-3.5 rounded leading-relaxed">
                {selectedItem.summary}
              </p>

              <ul className="space-y-2.5 text-xs sm:text-[13px] leading-relaxed">
                {selectedItem.details.map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-2 h-2 rounded-xs bg-[#c74a02] shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#dec6b0] flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="flex items-center gap-1.5 font-bold text-[#7b0406] tabular-nums">
                  <PhoneCall className="w-3.5 h-3.5" />
                  Helpline: 155257
                </span>

                <div className="flex items-center gap-2 ml-auto">
                  {selectedItem.officialUrl && (
                    <a
                      href={selectedItem.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-1.5 bg-[#fdf7f0] hover:bg-[#c74a02] text-[#7b0406] hover:text-white border border-[#c74a02] font-bold px-4 py-2 rounded text-xs transition-colors"
                    >
                      <span>Official TTD Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={onCloseItem}
                    className="min-h-[40px] bg-[#7b0406] hover:bg-[#5e0304] text-white font-semibold px-5 py-2 rounded cursor-pointer text-xs transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Watch Temple Live / SVBC Modal */}
      {liveOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="live-modal-title"
          onClick={onCloseLive}
        >
          <div
            className="bg-white text-[#1c140e] border border-[#dec6b0] rounded-lg max-w-xl w-full max-h-[90dvh] flex flex-col shadow-2xl overflow-hidden animate-ttd-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#7b0406] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#e5680b] shrink-0">
              <div className="flex items-center gap-2.5">
                <Video className="w-5 h-5 text-[#ffd78a]" />
                <div>
                  <h2 id="live-modal-title" className="font-serif text-lg font-bold">
                    Live from Tirumala — SVBC &amp; Temple Schedule
                  </h2>
                  <p className="text-xs text-[#fff0db]">
                    Sri Venkateswara Bhakthi Channel &amp; Live Darshan Status
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onCloseLive}
                className="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                aria-label="Close live modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 text-xs overflow-y-auto flex-1">
              <div className="bg-[#fdf7f0] border border-[#dec6b0] rounded p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#c74a02] font-bold">
                    SSD Live Telemetry ({ssdStatus.date})
                  </div>
                  <div className="text-sm font-bold text-[#1c140e] mt-1 tabular-nums">
                    Running Slot: Slot {ssdStatus.runningSlot} · Balance:{" "}
                    {ssdStatus.balanceTickets}
                  </div>
                </div>
                <a
                  href="http://www.svbcttd.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center gap-1.5 bg-[#c74a02] hover:bg-[#9b2f02] text-white font-bold px-4 py-2 rounded"
                >
                  <span>Open SVBC Official Stream</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#7b0406] font-bold mb-2.5">
                  <Clock className="w-4 h-4" />
                  <span>
                    Today&apos;s Sanctum Schedule ({daySchedule.dateLabel})
                  </span>
                </div>
                <div className="divide-y divide-[#ebd7c4] border border-[#dec6b0] rounded">
                  {daySchedule.slots.slice(0, 8).map((slot, idx) => (
                    <div
                      key={`${slot.time}-${slot.activity}`}
                      className={`px-3.5 py-2.5 flex items-center justify-between gap-3 ${
                        idx % 2 === 0 ? "bg-[#f7e8e0]/60" : "bg-white"
                      }`}
                    >
                      <span className="font-mono text-[#a40609] font-bold tabular-nums shrink-0">
                        {slot.time}
                      </span>
                      <span className="text-[#1c140e] font-medium text-right">
                        {slot.activity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Login / Register Modal */}
      {loginOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-modal-title"
          onClick={closeLogin}
        >
          <div
            className="bg-white border border-[#dec6b0] rounded-lg max-w-md w-full max-h-[90dvh] flex flex-col shadow-2xl overflow-hidden animate-ttd-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#7b0406] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#e5680b] shrink-0">
              <div className="flex items-center gap-2.5">
                <User className="w-5 h-5 text-[#ffd78a]" />
                <div>
                  <h2 id="login-modal-title" className="font-serif text-base font-bold">
                    TTD Pilgrim Account
                  </h2>
                  <p className="text-[11px] text-[#fff0db]">
                    Darshan, Seva &amp; Accommodation Portal
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeLogin}
                className="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                aria-label="Close login modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs overflow-y-auto flex-1">
              <div className="grid grid-cols-2 bg-[#f7e8e0] p-1 rounded border border-[#dec6b0]">
                <button
                  type="button"
                  onClick={() => {
                    setLoginMode("login");
                    setOtpRequested(false);
                  }}
                  className={`py-2 rounded font-bold cursor-pointer ${
                    loginMode === "login"
                      ? "bg-[#7b0406] text-white"
                      : "text-[#524134]"
                  }`}
                >
                  Pilgrim Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoginMode("register");
                    setOtpRequested(false);
                  }}
                  className={`py-2 rounded font-bold cursor-pointer ${
                    loginMode === "register"
                      ? "bg-[#7b0406] text-white"
                      : "text-[#524134]"
                  }`}
                >
                  New Registration
                </button>
              </div>

              {otpRequested ? (
                <div className="bg-[#fdf7f0] border border-[#dec6b0] rounded p-4 space-y-3 text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#2e5e3e] mx-auto" />
                  <p className="font-bold text-[#1c140e]">
                    Official Booking Authentication
                  </p>
                  <p className="text-[#524134] leading-relaxed">
                    For real Aadhaar-linked Darshan, Seva, and Room bookings,
                    TTD authenticates securely on the official booking portal.
                  </p>
                  <a
                    href="https://ttdevasthanams.ap.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#7b0406] text-white font-semibold px-5 py-2.5 rounded"
                  >
                    <span>Continue on ttdevasthanams.ap.gov.in</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setOtpRequested(true);
                  }}
                  className="space-y-3.5"
                >
                  <div>
                    <label className="block font-bold text-[#1c140e] mb-1.5">
                      {loginMode === "login"
                        ? "Registered Mobile Number or Email"
                        : "Enter Mobile Number (for OTP)"}
                    </label>
                    <input
                      type="text"
                      required
                      value={mobileInput}
                      onChange={(e) => setMobileInput(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full min-h-[42px] px-3.5 py-2 border border-[#dec6b0] rounded bg-white text-[#1c140e] focus:outline-none focus:border-[#c74a02]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[42px] bg-[#c74a02] hover:bg-[#a63902] text-white font-bold rounded cursor-pointer transition-colors"
                  >
                    {loginMode === "login"
                      ? "Proceed to Official Booking Sign-In"
                      : "Proceed to New Pilgrim Registration"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Feedback Drawer */}
      {feedbackOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-stretch sm:justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-modal-title"
          onClick={resetAndCloseFeedback}
        >
          <div
            className="bg-[#f9f5ef] border-t sm:border-t-0 sm:border-l border-[#dec6b0] rounded-t-lg sm:rounded-none w-full max-h-[90dvh] sm:max-h-full sm:max-w-md sm:h-full shadow-2xl flex flex-col overflow-hidden animate-ttd-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#7b0406] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#e5680b] shrink-0">
              <div className="flex items-center gap-2.5">
                <MessageSquareHeart className="w-5 h-5 text-[#ffd78a]" />
                <div>
                  <h2 id="feedback-modal-title" className="font-serif text-base font-bold">
                    Pilgrim Feedback &amp; Suggestions
                  </h2>
                  <p className="text-[11px] text-[#fff0db]">
                    Tirumala Tirupati Devasthanams
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetAndCloseFeedback}
                className="min-w-[40px] min-h-[40px] rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                aria-label="Close feedback drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {feedbackSubmitted ? (
              <div className="p-8 flex-1 flex flex-col items-center justify-center text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#2e5e3e]" />
                <h3 className="font-serif text-lg font-bold text-[#7b0406]">
                  Om Namo Venkatesaya — Feedback Recorded
                </h3>
                <p className="text-xs sm:text-sm text-[#524134] leading-relaxed max-w-xs">
                  Thank you{feedbackForm.name ? `, ${feedbackForm.name}` : ""}. Your
                  feedback regarding{" "}
                  <span className="font-bold text-[#1c140e]">
                    {feedbackForm.category}
                  </span>{" "}
                  has been recorded for this portal session.
                </p>
                <button
                  type="button"
                  onClick={resetAndCloseFeedback}
                  className="min-h-[42px] bg-[#7b0406] hover:bg-[#5e0304] text-white font-semibold px-6 py-2 rounded text-xs cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleFeedbackSubmit}
                className="p-6 space-y-4 text-xs flex-1 overflow-y-auto"
              >
                <div>
                  <label className="block font-bold text-[#1c140e] mb-1.5">
                    Pilgrim Name
                  </label>
                  <input
                    type="text"
                    required
                    value={feedbackForm.name}
                    onChange={(e) =>
                      setFeedbackForm({ ...feedbackForm, name: e.target.value })
                    }
                    placeholder="Enter your name"
                    className="w-full min-h-[42px] px-3.5 py-2 border border-[#dec6b0] rounded bg-white text-[#1c140e] focus:outline-none focus:border-[#c74a02]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#1c140e] mb-1.5">
                    Email / Mobile (Optional)
                  </label>
                  <input
                    type="text"
                    value={feedbackForm.email}
                    onChange={(e) =>
                      setFeedbackForm({ ...feedbackForm, email: e.target.value })
                    }
                    placeholder="pilgrim@example.com"
                    className="w-full min-h-[42px] px-3.5 py-2 border border-[#dec6b0] rounded bg-white text-[#1c140e] focus:outline-none focus:border-[#c74a02]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#1c140e] mb-1.5">
                    Service Category
                  </label>
                  <select
                    value={feedbackForm.category}
                    onChange={(e) =>
                      setFeedbackForm({
                        ...feedbackForm,
                        category: e.target.value,
                      })
                    }
                    className="w-full min-h-[42px] px-3.5 py-2 border border-[#dec6b0] rounded bg-white text-[#1c140e] focus:outline-none focus:border-[#c74a02]"
                  >
                    <option>Darshan &amp; Queue Facilities</option>
                    <option>Arjitha Sevas &amp; Online Booking</option>
                    <option>Tirumala Accommodation</option>
                    <option>Annaprasadam &amp; Cleanliness</option>
                    <option>Panchagavya Products</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#1c140e] mb-1.5">
                    Comments / Suggestions
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={feedbackForm.message}
                    onChange={(e) =>
                      setFeedbackForm({
                        ...feedbackForm,
                        message: e.target.value,
                      })
                    }
                    placeholder="Share your pilgrimage experience or suggestion..."
                    className="w-full px-3.5 py-2.5 border border-[#dec6b0] rounded bg-white text-[#1c140e] focus:outline-none focus:border-[#c74a02]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={resetAndCloseFeedback}
                    className="min-h-[42px] px-4 py-2 rounded border border-[#dec6b0] bg-white text-[#524134] hover:bg-[#f7e8e0] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[42px] bg-[#7b0406] hover:bg-[#5e0304] text-white font-semibold px-6 py-2 rounded cursor-pointer"
                  >
                    Submit Feedback
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
