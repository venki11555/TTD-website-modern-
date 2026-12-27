"use client";
import { assetPath } from "@/lib/assetPath";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Flower2,
  HandHeart,
  BedDouble,
  CircleDot,
  FileCheck2,
  Info,
  Megaphone,
} from "lucide-react";
import {
  QUICK_ACTIONS,
  TICKER_MESSAGES,
  PortalLinkItem,
} from "@/data/portalData";

interface HeroBannerAndTickerProps {
  flashNews: string;
  language: string;
  onSelectLink: (item: PortalLinkItem) => void;
  onOpenLiveDarshan: () => void;
  onJumpToUpdates: () => void;
}

const HERO_SLIDES = [
  {
    id: "sanctuary-twilight",
    src: assetPath("/images/hero-full-sanctuary.jpg"),
    alt: "Tirumala Sri Venkateswara Swamy with Sridevi and Bhudevi in Golden Prabhavali over Seshachalam Hills",
    fitClass: "object-cover object-center",
  },
  {
    id: "ananda-nilayam-night",
    src: assetPath("/images/ttd/temple-illumination.jpg"),
    alt: "Tirumala Sri Vari Temple illuminated during Brahmotsavam festival",
    fitClass: "object-cover object-center",
  },
  {
    id: "temple-complex-evening",
    src: assetPath("/images/ttd/temple-night.jpg"),
    alt: "Ananda Nilayam Vimanam and Mahadwaram evening illumination",
    fitClass: "object-cover object-center",
  },
];

const HERO_LABELS: Record<
  string,
  { welcome: string; sub: string; desc: string; book: string; live: string }
> = {
  English: {
    welcome: "Welcome to",
    sub: "Tirumala Tirupati Devasthanams",
    desc: "The official portal for Darshan, Seva, Donations and all services of Lord Sri Venkateswara.",
    book: "Book Darshan",
    live: "Watch Temple Live",
  },
  తెలుగు: {
    welcome: "స్వాగతం",
    sub: "తిరుమల తిరుపతి దేవస్థానములు",
    desc: "శ్రీ వేంకటేశ్వర స్వామివారి దర్శనం, ఆర్జిత సేవలు, విరాళాలు మరియు భక్తుల సేవల అధికారిక పోర్టల్.",
    book: "దర్శనం బుకింగ్",
    live: "ప్రత్యక్ష ప్రసారం",
  },
  हिन्दी: {
    welcome: "सुस्वागतम्",
    sub: "तिरुमला तिरुपति देवस्थानम",
    desc: "भगवान श्री वेंकटेश्वर के दर्शन, सेवा, दान और सभी भक्त सेवाओं का आधिकारिक पोर्टल।",
    book: "दर्शन बुक करें",
    live: "लाइव दर्शन देखें",
  },
  தமிழ்: {
    welcome: "நல்வரவு",
    sub: "திருமலை திருப்பதி தேவஸ்தானம்",
    desc: "ஸ்ரீ வெங்கடேசப் பெருமாள் தரிசனம், சேவைகள், நன்கொடைகள் மற்றும் பக்தர் சேவைகளுக்கான அதிகாரப்பூர்வ தளம்.",
    book: "தரிசனம் முன்பதிவு",
    live: "நேரலை தரிசனம்",
  },
};

export default function HeroBannerAndTicker({
  flashNews,
  language,
  onSelectLink,
  onOpenLiveDarshan,
  onJumpToUpdates,
}: HeroBannerAndTickerProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [advisoryIdx, setAdvisoryIdx] = useState(0);
  const [advisoryPaused, setAdvisoryPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const advisories = [flashNews, ...TICKER_MESSAGES.slice(1)];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || advisoryPaused) return;
    const timer = setInterval(() => {
      setAdvisoryIdx((prev) => (prev + 1) % advisories.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, advisoryPaused, advisories.length]);

  const labels = HERO_LABELS[language] || HERO_LABELS.English;
  const currentSlide = HERO_SLIDES[activeSlide];
  const currentAdvisory = advisories[advisoryIdx] || advisories[0];

  const ribbonActions = [
    {
      top: "Darshan",
      bottom: "Booking",
      icon: CalendarDays,
      onClick: () => onSelectLink(QUICK_ACTIONS.onlineBooking),
    },
    {
      top: "Seva",
      bottom: "Booking",
      icon: Flower2,
      onClick: () =>
        onSelectLink({
          title: "Arjitha Seva Booking (e-DIP & FCFS)",
          badge: "Seva Booking",
          summary:
            "Book Suprabhatam, Thomala, Archana, Kalyanotsavam, Unjal Seva & Sahasra Deepalankara Seva.",
          officialUrl: "https://www.tirumala.org/ArjithaSevas.aspx",
          details: [
            "e-DIP Lucky Dip: 18th to 20th of each month (10:00 AM).",
            "First-Come-First-Served Sevas: Around 21st–22nd of each month on ttdevasthanams.ap.gov.in.",
          ],
        }),
    },
    {
      top: "Donations",
      bottom: "(Hundi)",
      icon: HandHeart,
      onClick: () =>
        onSelectLink({
          title: "Online e-Hundi & Charitable Donations",
          badge: "TTD e-Donation",
          summary:
            "Offer sacred donations directly to Srivari Hundi, SRIVANI Trust, Annaprasadam & Pranadana Trusts.",
          officialUrl: "https://tirupatibalaji.ap.gov.in/#/edonation",
          details: [
            "Eligible donations qualify for Income Tax Exemption under Section 80(G).",
            "SRIVANI Trust donors contributing ₹10,000+ receive Break Darshan privileges per TTD norms.",
          ],
        }),
    },
    {
      top: "Accommodation",
      bottom: "(Rooms)",
      icon: BedDouble,
      onClick: () =>
        onSelectLink({
          title: "Tirumala & Tirupati Accommodation",
          badge: "Rooms & Cottages",
          summary:
            "Reserve cottages and rest houses at Tirumala CRO, Srinivasam, Madhavam & Vishnu Nivasam.",
          officialUrl: "https://www.tirumala.org/AccommodationAtTirumala.aspx",
          details: [
            "Srinivasam Complex: ₹200–₹600 | Madhavam Suites: ₹800–₹1,000 | Vishnu Nivasam: ₹300–₹1,500.",
            "Strict 24-hour checkout and original Aadhaar verification apply.",
          ],
        }),
    },
    {
      top: "Sri Vari",
      bottom: "Laddu",
      icon: CircleDot,
      onClick: () =>
        onSelectLink({
          title: "Srivari Laddu Prasadam Counters",
          badge: "Prasadam",
          summary:
            "Sacred Srivari Laddu distribution for Darshan & Seva ticket holders at Tirumala.",
          officialUrl: "https://www.tirumala.org/Sarvadarshanam.aspx",
          details: [
            "Prepared with pure cow ghee, cardamom, cashews, raisins, and sugar candy in the temple Potu.",
            "Issued against valid biometric Darshan token/ticket at Tirumala Laddu Complex counters.",
          ],
        }),
    },
    {
      top: "E-Services",
      bottom: "(Certificates)",
      icon: FileCheck2,
      onClick: () =>
        onSelectLink({
          title: "TTD E-Services & Donor Certificates",
          badge: "e-Services",
          summary:
            "Download 80(G) tax receipts, Kalyana Vedika certificates, and Srivari Seva passes.",
          officialUrl: "https://ttdevasthanams.ap.gov.in",
          details: [
            "Access digital receipts, Kalyanam certificates, and accommodation refund statuses using your registered mobile.",
          ],
        }),
    },
    {
      top: "Latest",
      bottom: "Updates",
      icon: Info,
      onClick: onJumpToUpdates,
    },
  ];

  return (
    <>
      {/* Full-Bleed Sanctuary Hero: Clean Stacked Uncropped Visual on Mobile + Full Panoramic Stage on Desktop/4K */}
      <section
        aria-label="Tirumala Sri Venkateswara Swamy Sanctuary Hero"
        className="relative w-full overflow-hidden bg-[#050c1d] text-white"
      >
        {/* MOBILE / TABLET (<1024px): Uncropped 16:9 Full Sanctuary Image Above Clean Text + Action Ribbon */}
        <div className="lg:hidden">
          <div className="relative aspect-[16/9] w-full bg-[#050c1d] overflow-hidden">
            <Image
              key={`mob-${currentSlide.id}`}
              src={currentSlide.src}
              alt={currentSlide.alt}
              fill
              preload
              sizes="100vw"
              className="object-cover object-center animate-ttd-fade"
            />
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#050c1d] to-transparent pointer-events-none" />

            {/* Touch Slide Arrows */}
            <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between pointer-events-none">
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) =>
                    prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
                  )
                }
                className="pointer-events-auto w-9 h-9 rounded-full bg-[#060e24]/75 border border-[#e5b34c]/55 text-[#f6d388] flex items-center justify-center cursor-pointer"
                aria-label="Previous hero view"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                className="pointer-events-auto w-9 h-9 rounded-full bg-[#060e24]/75 border border-[#e5b34c]/55 text-[#f6d388] flex items-center justify-center cursor-pointer"
                aria-label="Next hero view"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="ttd-shell pt-4 pb-6 space-y-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#dfb15b]/80" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f5dfb1]">
                  {labels.welcome}
                </span>
                <span className="h-px w-8 bg-[#dfb15b]/80" />
              </div>

              <div>
                <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#e5b34c] leading-none">
                  TTD
                </h1>
                <p className="font-serif text-lg sm:text-xl font-semibold text-white mt-1">
                  {labels.sub}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#dce2f0] leading-relaxed">
                {labels.desc}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectLink(QUICK_ACTIONS.onlineBooking)}
                  className="ttd-gold-shimmer min-h-[44px] inline-flex items-center gap-2 text-[#1a120a] font-bold text-xs sm:text-sm px-5 py-2 rounded-full shadow-lg cursor-pointer"
                >
                  <span>{labels.book}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenLiveDarshan}
                  className="min-h-[44px] inline-flex items-center gap-2 bg-[#0b152d] hover:bg-[#132245] border border-[#dfb15b]/60 text-white font-semibold text-xs sm:text-sm px-4 py-2 rounded-full cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-[#dfb15b]" />
                  <span>{labels.live}</span>
                </button>
              </div>
            </div>

            <div className="bg-[#121621]/95 border border-[#dfb15b]/50 rounded-xl p-2 shadow-lg">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {ribbonActions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={`mob-${item.top}-${item.bottom}`}
                      type="button"
                      onClick={item.onClick}
                      className="min-h-[48px] flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white/4 hover:bg-white/10 transition-colors cursor-pointer text-left min-w-0"
                    >
                      <Icon
                        className="w-4 h-4 text-[#dfb15b] shrink-0"
                        strokeWidth={1.7}
                      />
                      <div className="leading-tight min-w-0">
                        <div className="text-[11.5px] font-semibold text-white truncate">
                          {item.top}
                        </div>
                        <div className="text-[10px] text-[#d5c6b0] truncate">
                          {item.bottom}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP & 4K (1024px+): Full-Width Panoramic Composition with Floating 7-Action Bronze Ribbon */}
        <div className="hidden lg:flex relative w-full min-h-[590px] xl:min-h-[630px] 2xl:min-h-[700px] flex-col justify-between">
          <Image
            key={currentSlide.id}
            src={currentSlide.src}
            alt={currentSlide.alt}
            fill
            preload
            sizes="100vw"
            className={`${currentSlide.fitClass} animate-ttd-fade`}
          />

          <div
            className={`absolute inset-0 pointer-events-none ${
              activeSlide === 0
                ? "bg-gradient-to-r from-[#040a1a]/88 via-[#040a1a]/25 to-transparent"
                : "bg-gradient-to-r from-[#040a1a]/88 via-[#040a1a]/55 to-[#040a1a]/20"
            }`}
          />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#040a1a]/92 via-[#040a1a]/45 to-transparent pointer-events-none" />

          {activeSlide === 0 && (
            <div className="hidden 2xl:block absolute right-12 top-12 text-right pointer-events-none select-none z-10">
              <p className="font-serif italic text-2xl text-[#f5dfb1]/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] leading-tight">
                Om Namo
                <br />
                Venkatesaya
              </p>
              <div className="w-24 h-px bg-gradient-to-l from-[#dfb15b] to-transparent ml-auto mt-1.5" />
            </div>
          )}

          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) =>
                prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
              )
            }
            className="flex absolute left-3 xl:left-5 top-1/2 -translate-y-10 z-20 w-10 h-10 rounded-full bg-[#070f24]/65 hover:bg-[#070f24] border border-[#dfb15b]/50 text-[#f6d388] items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
            aria-label="Previous hero view"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
            }
            className="flex absolute right-3 xl:right-5 top-1/2 -translate-y-10 z-20 w-10 h-10 rounded-full bg-[#070f24]/65 hover:bg-[#070f24] border border-[#dfb15b]/50 text-[#f6d388] items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
            aria-label="Next hero view"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="relative z-10 ttd-shell pt-14 pb-6 flex-1 flex flex-col justify-between gap-8">
            <div className="max-w-[540px] space-y-3.5 my-auto">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#dfb15b]/80" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#f5dfb1]">
                  {labels.welcome}
                </span>
                <span className="h-px w-10 bg-[#dfb15b]/80" />
              </div>

              <div>
                <h1 className="font-serif text-[clamp(3.25rem,4.4vw,4.5rem)] font-bold tracking-[0.02em] text-[#e5b34c] leading-[0.95] drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">
                  TTD
                </h1>
                <p className="font-serif text-2xl 2xl:text-[28px] font-semibold text-white mt-1.5 leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                  {labels.sub}
                </p>
              </div>

              <div className="w-44 h-px bg-gradient-to-r from-[#dfb15b] via-[#dfb15b]/50 to-transparent" />

              <p className="text-[15px] text-[#e5e9f4] leading-[1.6] max-w-[42ch] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                {labels.desc}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectLink(QUICK_ACTIONS.onlineBooking)}
                  className="ttd-gold-shimmer min-h-[44px] inline-flex items-center gap-2 text-[#1a120a] font-bold text-sm px-6 py-2.5 rounded-full shadow-lg cursor-pointer"
                >
                  <span>{labels.book}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenLiveDarshan}
                  className="min-h-[44px] inline-flex items-center gap-2 bg-[#0b152d]/85 hover:bg-[#132245] border border-[#dfb15b]/60 text-white font-semibold text-sm px-5 py-2.5 rounded-full backdrop-blur-xs transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-[#dfb15b]" />
                  <span>{labels.live}</span>
                </button>
              </div>

              <div className="flex items-center gap-2 pt-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Hero banner slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeSlide === idx
                        ? "w-7 bg-[#e5b34c]"
                        : "w-2 bg-white/45 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="bg-[#121621]/90 backdrop-blur-md border border-[#dfb15b]/55 rounded-full px-4 py-2 shadow-[0_14px_38px_rgba(0,0,0,0.55)]">
              <div className="grid grid-cols-7 divide-x divide-[#dfb15b]/25">
                {ribbonActions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={`${item.top}-${item.bottom}`}
                      type="button"
                      onClick={item.onClick}
                      className="group min-h-[48px] flex items-center justify-center gap-2 px-2.5 py-1.5 hover:bg-white/8 transition-colors cursor-pointer text-left min-w-0"
                    >
                      <Icon
                        className="w-5 h-5 text-[#dfb15b] group-hover:scale-110 transition-transform shrink-0"
                        strokeWidth={1.65}
                      />
                      <div className="leading-tight min-w-0">
                        <div className="text-xs font-semibold text-white group-hover:text-[#dfb15b] transition-colors truncate">
                          {item.top}
                        </div>
                        <div className="text-[11px] text-[#d5c6b0] truncate">
                          {item.bottom}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official tirumala.org Kumkum-Saffron Flash News Ticker Bar */}
      <div className="w-full bg-[#9b1b0e] border-y-2 border-[#dfb15b]/65 text-white">
        <div className="ttd-shell py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
            <span className="inline-flex items-center gap-1.5 bg-[#c74a02] border border-[#f5c774]/70 text-white px-2.5 py-1 rounded text-[11px] font-bold tracking-wider uppercase shrink-0">
              <Megaphone className="w-3.5 h-3.5" />
              <span>Flash News</span>
            </span>

            <button
              type="button"
              onClick={() =>
                onSelectLink({
                  title: "Tirumala Official Pilgrim Advisory",
                  badge: "Flash News · tirumala.org",
                  summary: currentAdvisory,
                  officialUrl: "https://www.tirumala.org/",
                  details: [
                    ...advisories,
                    "For booking modifications or refunds, log in to https://ttdevasthanams.ap.gov.in or dial 155257.",
                  ],
                })
              }
              className="text-left text-xs sm:text-sm text-white hover:text-[#fde2a6] font-medium line-clamp-2 sm:line-clamp-1 cursor-pointer min-w-0"
            >
              {currentAdvisory}
            </button>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
            <span className="text-[11px] font-mono text-[#fde2a6] tabular-nums mr-1">
              {advisoryIdx + 1} / {advisories.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setAdvisoryIdx((prev) =>
                  prev === 0 ? advisories.length - 1 : prev - 1
                )
              }
              className="min-w-[34px] min-h-[34px] rounded bg-white/12 hover:bg-white/22 flex items-center justify-center cursor-pointer"
              aria-label="Previous flash news"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setAdvisoryPaused((p) => !p)}
              className="min-w-[34px] min-h-[34px] rounded bg-white/12 hover:bg-white/22 flex items-center justify-center cursor-pointer"
              aria-label={advisoryPaused ? "Resume flash news" : "Pause flash news"}
            >
              {advisoryPaused ? (
                <Play className="w-3.5 h-3.5" />
              ) : (
                <Pause className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                setAdvisoryIdx((prev) => (prev + 1) % advisories.length)
              }
              className="min-w-[34px] min-h-[34px] rounded bg-white/12 hover:bg-white/22 flex items-center justify-center cursor-pointer"
              aria-label="Next flash news"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
