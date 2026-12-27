"use client";
import { assetPath } from "@/lib/assetPath";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ChevronDown,
  Menu,
  X,
  Search,
  Bell,
  User,
  Globe,
  PhoneCall,
  Home,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { NAV_ITEMS, QUICK_ACTIONS, PortalLinkItem } from "@/data/portalData";
import OmNamoPlayer from "./OmNamoPlayer";
import {
  SacredTempleToranaFrieze,
  SacredTilakMotif,
} from "./PortalBrandAssets";

interface PortalHeaderProps {
  onSelectLink: (item: PortalLinkItem) => void;
  onOpenFeedback: () => void;
  onOpenLogin: () => void;
  onGoHome: () => void;
  onJumpToUpdates: () => void;
  onJumpToGallery: () => void;
  textScale: "sm" | "md" | "lg";
  onChangeTextScale: (scale: "sm" | "md" | "lg") => void;
  language: string;
  onChangeLanguage: (lang: string) => void;
}

const LANGUAGES = ["English", "తెలుగు", "हिन्दी", "தமிழ்"];

export default function PortalHeader({
  onSelectLink,
  onOpenFeedback,
  onOpenLogin,
  onGoHome,
  onJumpToUpdates,
  onJumpToGallery,
  textScale,
  onChangeTextScale,
  language,
  onChangeLanguage,
}: PortalHeaderProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenuId(null);
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const templesMenu = NAV_ITEMS.find((n) => n.id === "temples")!;
  const pilgrimMenu = NAV_ITEMS.find((n) => n.id === "pilgrim-services")!;
  const onlineMenu = NAV_ITEMS.find((n) => n.id === "online-services")!;
  const newsMenu = NAV_ITEMS.find((n) => n.id === "news-events")!;
  const galleryMenu = NAV_ITEMS.find((n) => n.id === "photo-gallery")!;
  const mgmtMenu = NAV_ITEMS.find((n) => n.id === "ttd-management")!;
  const infoMenu = NAV_ITEMS.find((n) => n.id === "general-info")!;

  const primaryMenus = [
    { id: "temples", label: "Temples", nav: templesMenu },
    { id: "pilgrim-services", label: "Pilgrim Services", nav: pilgrimMenu },
    { id: "online-services", label: "Online Services", nav: onlineMenu },
    { id: "news-events", label: "News & Events", nav: newsMenu },
    { id: "photo-gallery", label: "Photo Gallery", nav: galleryMenu },
  ];

  const handleSubItemClick = (
    title: string,
    subtitle: string,
    category: string,
    officialUrl?: string
  ) => {
    setOpenMenuId(null);
    setMobileOpen(false);
    onSelectLink({
      title,
      summary: subtitle,
      badge: category,
      officialUrl,
      details: [
        `${title} is administered under ${category} by Tirumala Tirupati Devasthanams (TTD).`,
        subtitle,
        "For real-time slot verification or pilgrim support, contact the 24×7 TTD Call Center at 155257.",
      ],
    });
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full bg-[#060e24] text-white transition-all duration-300 ${
        scrolled
          ? "shadow-[0_12px_36px_rgba(4,9,24,0.68)]"
          : "shadow-[0_6px_22px_rgba(4,9,24,0.45)]"
      }`}
    >
      {/* Tier 1: Top Ceremonial Sacred Utility Bar */}
      <div className="ttd-utility-bar">
        <div className="ttd-nav-shell min-h-[36px] py-1 flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <SacredTilakMotif className="w-3.5 h-3.5 shrink-0 animate-ttd-diya" />
            <OmNamoPlayer />
            <span
              lang="te"
              className="hidden xl:inline text-[#f3d48c] font-semibold tracking-wide truncate pl-2 border-l border-[#e5b34c]/30"
            >
              తిరుమల తిరుపతి దేవస్థానములు · ఏడుకొండలవాడా వెంకటరమణా గోవిందా గోవిందా
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectLink(QUICK_ACTIONS.callCenter)}
              className="group inline-flex items-center gap-1 text-[#f6d388] hover:text-white font-semibold cursor-pointer tabular-nums transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff7e42] animate-ttd-diya" />
              <PhoneCall className="w-3 h-3 text-[#e5b34c] group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline text-[#e7cf9d]">24×7 Helpline:</span>
              <span className="font-mono font-bold tracking-wide">155257</span>
            </button>

            <span className="text-white/25 hidden sm:inline">|</span>

            <button
              type="button"
              onClick={onOpenFeedback}
              className="hidden sm:inline text-[#e2e7f2] hover:text-[#e5b34c] transition-colors cursor-pointer"
            >
              Feedback
            </button>

            <span className="text-white/25 hidden md:inline">|</span>

            {/* Root Typography Scale */}
            <div className="hidden md:flex items-center gap-0.5 bg-white/8 border border-[#e5b34c]/30 rounded-md px-1 py-0.5 text-[10.5px]">
              {(["sm", "md", "lg"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onChangeTextScale(s)}
                  className={`px-1.5 rounded transition-colors cursor-pointer ${
                    textScale === s
                      ? "text-[#1a120a] font-bold bg-[#e5b34c]"
                      : "text-[#e2e7f2] hover:text-white"
                  }`}
                  title={
                    s === "sm"
                      ? "Smaller text"
                      : s === "lg"
                      ? "Larger text"
                      : "Default text"
                  }
                >
                  {s === "sm" ? "A-" : s === "lg" ? "A+" : "A"}
                </button>
              ))}
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-expanded={langOpen}
                className="flex items-center gap-1 text-[11px] font-medium text-[#f5dfb1] hover:text-white px-2 py-0.5 rounded-md bg-white/8 hover:bg-white/15 border border-[#e5b34c]/35 transition-all cursor-pointer"
              >
                <Globe className="w-3 h-3 text-[#e5b34c]" />
                <span className="max-[370px]:hidden">{language}</span>
                <ChevronDown
                  className={`w-3 h-3 opacity-80 transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {langOpen && (
                <div className="animate-ttd-nav-reveal ttd-lang-popover absolute right-0 top-full mt-1.5 w-32 rounded-md shadow-2xl py-1 z-50">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        onChangeLanguage(lang);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                        language === lang
                          ? "text-[#e5b34c] font-bold bg-white/10"
                          : "text-white/95 hover:bg-white/10 hover:text-[#f5dfb1]"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tier 2: Full-Width Royal Temple-Indigo Main Navbar (Safe from 320px Mobile to 4K) */}
      <nav aria-label="Primary Navigation" className="ttd-royal-navbar">
        <div className="ttd-nav-shell h-[58px] sm:h-[66px] flex items-center justify-between gap-2 sm:gap-3">
          {/* Traditional Brand Lockup — cleanly truncates on 320px phones so Menu button never clips */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onGoHome();
            }}
            className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer focus:outline-none min-w-0 flex-1 xl:flex-none xl:shrink-0"
          >
            <div className="relative shrink-0">
              <span
                aria-hidden="true"
                className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#b88424]/60 via-[#f8df9c]/50 to-[#b88424]/60 blur-[2px] opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="relative bg-white rounded-full p-0.5 ring-2 ring-[#e5b34c] shadow-md">
                <Image
                  src={assetPath("/images/ttd/TTD-Logo.png")}
                  alt="Tirumala Tirupati Devasthanams Logo"
                  width={44}
                  height={39}
                  className="w-7 h-6 sm:w-9 sm:h-8 object-contain group-hover:scale-105 transition-transform duration-300"
                  preload
                />
              </div>
            </div>

            <div className="leading-tight min-w-0">
              <div className="font-serif font-bold text-[12px] sm:text-[13.5px] 2xl:text-[14.5px] text-white group-hover:text-[#f6d388] transition-colors tracking-wide truncate">
                Tirumala Tirupati Devasthanams
              </div>
              <div className="text-[10px] text-[#e7cf9d] truncate">
                <span className="sm:hidden">Govt. of A.P. (TTD)</span>
                <span className="hidden sm:inline">
                  Govt. of Andhra Pradesh (TTD) · tirumala.org
                </span>
              </div>
            </div>

            {/* Traditional Temple Vimanam Niche Frame on Wide Desktop Viewports */}
            <div className="hidden 2xl:block relative w-8 h-9 rounded-t-full rounded-b-sm overflow-hidden border border-[#e5b34c]/75 shadow-sm shrink-0 ml-1 group-hover:border-[#fff2c6] transition-colors">
              <Image
                src={assetPath("/images/ttd/Gopuram.jpg")}
                alt="Ananda Nilayam Vimanam"
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
          </button>

          {/* Traditional Carved Mandapa Capsule Navigation Bar (1280px–4K) */}
          <div className="hidden xl:flex items-center gap-0.5 2xl:gap-1 ttd-nav-capsule rounded-full px-2.5 2xl:px-3.5 py-1 shrink-0">
            <button
              type="button"
              onClick={onGoHome}
              className="relative px-2 2xl:px-2.5 py-1.5 text-[11.5px] 2xl:text-[12.5px] font-bold text-[#f6d388] flex items-center gap-1 cursor-pointer whitespace-nowrap group"
            >
              <Home className="w-3.5 h-3.5 text-[#e5b34c] group-hover:scale-110 transition-transform duration-200" />
              <span>Home</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-2 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#f6d388] to-transparent"
              />
            </button>

            <span
              aria-hidden="true"
              className="hidden 2xl:inline text-[#e5b34c]/45 text-[9px] px-0.5 select-none"
            >
              ◆
            </span>

            {primaryMenus.map(({ id, label, nav }) => {
              const isOpen = openMenuId === id;
              return (
                <div
                  key={id}
                  className="relative"
                  onMouseEnter={() => setOpenMenuId(id)}
                  onMouseLeave={() => setOpenMenuId(null)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (id === "photo-gallery") {
                        setOpenMenuId(null);
                        onJumpToGallery();
                      } else {
                        setOpenMenuId(isOpen ? null : id);
                      }
                    }}
                    aria-expanded={isOpen}
                    className={`relative px-2 2xl:px-2.5 py-1.5 text-[11.5px] 2xl:text-[12.5px] font-medium flex items-center gap-0.5 rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap group ${
                      isOpen
                        ? "text-[#f8df9c] bg-[#8b0f0c]/45"
                        : "text-[#e9eef9] hover:text-[#f8df9c]"
                    }`}
                  >
                    <span>{label}</span>
                    <ChevronDown
                      className={`w-3 h-3 text-[#e5b34c]/85 transition-transform duration-300 shrink-0 ${
                        isOpen
                          ? "rotate-180 text-[#f8df9c]"
                          : "group-hover:translate-y-0.5"
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-2 bottom-0.5 h-[2px] bg-gradient-to-r from-transparent via-[#e5b34c] to-transparent transition-transform duration-300 origin-center ${
                        isOpen
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="animate-ttd-nav-reveal absolute left-0 top-full pt-2.5 z-50">
                      <div className="w-[340px] ttd-dropdown-card rounded-lg overflow-hidden">
                        <div className="ttd-dropdown-header px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.16em] flex items-center justify-between">
                          <span className="flex items-center gap-1.5">
                            <span>❖</span>
                            <span>{label}</span>
                          </span>
                          {id === "photo-gallery" && (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                onJumpToGallery();
                              }}
                              className="text-white hover:text-[#ffd78a] underline cursor-pointer"
                            >
                              View Archive ↓
                            </button>
                          )}
                        </div>
                        <ul className="divide-y divide-[#f2e2d2] p-1.5">
                          {nav.items.map((sub) => (
                            <li key={sub.title}>
                              <button
                                type="button"
                                onClick={() =>
                                  handleSubItemClick(
                                    sub.title,
                                    sub.subtitle,
                                    label,
                                    sub.officialUrl
                                  )
                                }
                                className="w-full text-left px-3 py-2 rounded border-l-2 border-transparent hover:border-l-[#c74a02] hover:bg-[#fdf5ed] transition-all cursor-pointer group flex items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <div className="text-[12.5px] font-semibold text-[#1c140e] group-hover:text-[#8b0f0c] transition-colors">
                                    {sub.title}
                                  </div>
                                  <div className="text-[11px] text-[#524134] line-clamp-1 mt-0.5">
                                    {sub.subtitle}
                                  </div>
                                </div>
                                <ChevronRight className="w-3.5 h-3.5 text-[#c74a02] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Combined 2-Column Popover: Management & Info */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenuId("mgmt-info")}
              onMouseLeave={() => setOpenMenuId(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenuId(openMenuId === "mgmt-info" ? null : "mgmt-info")
                }
                aria-expanded={openMenuId === "mgmt-info"}
                className={`relative px-2 2xl:px-2.5 py-1.5 text-[11.5px] 2xl:text-[12.5px] font-medium flex items-center gap-0.5 rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap group ${
                  openMenuId === "mgmt-info"
                    ? "text-[#f8df9c] bg-[#8b0f0c]/45"
                    : "text-[#e9eef9] hover:text-[#f8df9c]"
                }`}
              >
                <span>Management &amp; Info</span>
                <ChevronDown
                  className={`w-3 h-3 text-[#e5b34c]/85 transition-transform duration-300 shrink-0 ${
                    openMenuId === "mgmt-info"
                      ? "rotate-180 text-[#f8df9c]"
                      : "group-hover:translate-y-0.5"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-2 bottom-0.5 h-[2px] bg-gradient-to-r from-transparent via-[#e5b34c] to-transparent transition-transform duration-300 origin-center ${
                    openMenuId === "mgmt-info"
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </button>

              {openMenuId === "mgmt-info" && (
                <div className="animate-ttd-nav-reveal absolute right-0 top-full pt-2.5 z-50">
                  <div className="w-[490px] ttd-dropdown-card rounded-lg overflow-hidden">
                    <div className="ttd-dropdown-header px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.16em] flex items-center justify-between">
                      <span>❖ Governance, Resolutions &amp; Pilgrim Guidelines</span>
                      <a
                        href="https://www.tirumala.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white hover:text-[#ffd78a]"
                      >
                        <span>tirumala.org</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    <div className="p-2.5 grid grid-cols-2 gap-3">
                      <div>
                        <div className="px-2 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8b0f0c] border-b border-[#f0e1d3]">
                          TTD Management
                        </div>
                        <ul className="divide-y divide-[#f6ece3]">
                          {mgmtMenu.items.map((sub) => (
                            <li key={sub.title}>
                              <button
                                type="button"
                                onClick={() =>
                                  handleSubItemClick(
                                    sub.title,
                                    sub.subtitle,
                                    "TTD Management",
                                    sub.officialUrl
                                  )
                                }
                                className="w-full text-left px-2 py-2 rounded border-l-2 border-transparent hover:border-l-[#c74a02] hover:bg-[#fdf5ed] transition-all cursor-pointer group"
                              >
                                <div className="text-xs font-semibold text-[#1c140e] group-hover:text-[#8b0f0c]">
                                  {sub.title}
                                </div>
                                <div className="text-[11px] text-[#524134] line-clamp-1 mt-0.5">
                                  {sub.subtitle}
                                </div>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-l border-[#e6d2bf] pl-3">
                        <div className="px-2 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8b0f0c] border-b border-[#f0e1d3]">
                          General Information
                        </div>
                        <ul className="divide-y divide-[#f6ece3]">
                          {infoMenu.items.map((sub) => (
                            <li key={sub.title}>
                              <button
                                type="button"
                                onClick={() =>
                                  handleSubItemClick(
                                    sub.title,
                                    sub.subtitle,
                                    "General Information",
                                    sub.officialUrl
                                  )
                                }
                                className="w-full text-left px-2 py-2 rounded border-l-2 border-transparent hover:border-l-[#c74a02] hover:bg-[#fdf5ed] transition-all cursor-pointer group"
                              >
                                <div className="text-xs font-semibold text-[#1c140e] group-hover:text-[#8b0f0c]">
                                  {sub.title}
                                </div>
                                <div className="text-[11px] text-[#524134] line-clamp-1 mt-0.5">
                                  {sub.subtitle}
                                </div>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onSelectLink(QUICK_ACTIONS.callCenter)}
              className="relative px-2 2xl:px-2.5 py-1.5 text-[11.5px] 2xl:text-[12.5px] font-medium text-[#e9eef9] hover:text-[#f8df9c] transition-colors cursor-pointer whitespace-nowrap group"
            >
              <span>Contact</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 bottom-0.5 h-[2px] bg-gradient-to-r from-transparent via-[#e5b34c] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"
              />
            </button>
          </div>

          {/* Right Quick Utilities & Brass-Gold Pilgrim Login */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToUpdates();
              }}
              className="group flex w-9 h-9 rounded-full bg-white/8 border border-[#e5b34c]/40 items-center justify-center text-[#f5dfb1] hover:border-[#f8df9c] hover:bg-[#8b0f0c]/45 hover:scale-105 transition-all cursor-pointer"
              title="Search Circulars & Services"
              aria-label="Search circulars"
            >
              <Search className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToUpdates();
              }}
              className="group relative hidden sm:flex w-9 h-9 rounded-full bg-white/8 border border-[#e5b34c]/30 items-center justify-center text-[#f5dfb1] hover:border-[#f8df9c] hover:bg-[#8b0f0c]/45 transition-all cursor-pointer"
              title="Latest Updates & Notifications"
              aria-label="View latest updates"
            >
              <Bell className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#e04819] ring-2 ring-[#091533] animate-ttd-diya"
              />
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="ttd-gold-shimmer hidden sm:inline-flex items-center gap-1.5 text-[#1a120a] text-xs font-extrabold px-3.5 2xl:px-4 py-1.5 rounded-full border border-[#fff2c6]/70 shadow-[0_4px_16px_rgba(229,179,76,0.28)] hover:shadow-[0_6px_22px_rgba(229,179,76,0.45)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5" />
              <span>Login / Register</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden min-w-[42px] min-h-[42px] p-1.5 rounded-lg border border-[#e5b34c]/55 bg-[#122044] hover:bg-[#8b0f0c]/55 text-[#f5dfb1] flex items-center justify-center transition-colors cursor-pointer"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Animated Traditional Mobile / Tablet Drawer (<1280px) */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="animate-ttd-nav-reveal ttd-mobile-drawer xl:hidden px-4 py-4 space-y-3 max-h-[78dvh] overflow-y-auto shadow-2xl"
          >
            {/* Mobile Account & Feedback Quick Row */}
            <div className="grid grid-cols-2 gap-2 sm:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="ttd-gold-shimmer min-h-[44px] flex items-center justify-center gap-1.5 text-[#1a120a] text-xs font-extrabold rounded-lg cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span>Login / Register</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenFeedback();
                }}
                className="min-h-[44px] flex items-center justify-center gap-1.5 bg-[#8b0f0c]/55 border border-[#e5b34c]/45 text-[#f5dfb1] text-xs font-semibold rounded-lg cursor-pointer"
              >
                <span>Pilgrim Feedback</span>
              </button>
            </div>

            {/* Mobile Font Scale & Quick Navigation Shortcuts */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-white/5 border border-[#e5b34c]/25 rounded-lg px-3 py-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onGoHome();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f6d388] cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home Top</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onJumpToGallery();
                }}
                className="text-xs font-semibold text-[#f5dfb1] hover:underline cursor-pointer"
              >
                Photo Gallery
              </button>

              <div className="flex items-center gap-1 text-[11px]">
                <span className="text-[#c7cde0] mr-0.5">Text:</span>
                {(["sm", "md", "lg"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onChangeTextScale(s)}
                    className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                      textScale === s
                        ? "bg-[#e5b34c] text-[#1a120a]"
                        : "bg-white/10 text-white"
                    }`}
                  >
                    {s === "sm" ? "A-" : s === "lg" ? "A+" : "A"}
                  </button>
                ))}
              </div>
            </div>

            {/* Accordion Category Tree */}
            <div>
              {NAV_ITEMS.map((nav) => {
                const isExpanded = openMenuId === nav.id;
                return (
                  <div key={nav.id} className="border-b border-[#e5b34c]/18 pb-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setOpenMenuId(isExpanded ? null : nav.id)}
                      className="w-full min-h-[44px] flex items-center justify-between text-left text-sm font-semibold text-white hover:text-[#f8df9c] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-[#e5b34c] text-xs">❖</span>
                        <span>{nav.label}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#e5b34c] transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isExpanded && (
                      <div className="animate-ttd-fade pl-2 space-y-1.5 mt-1 pb-1">
                        {nav.items.map((sub) => (
                          <button
                            key={sub.title}
                            type="button"
                            onClick={() =>
                              handleSubItemClick(
                                sub.title,
                                sub.subtitle,
                                nav.label,
                                sub.officialUrl
                              )
                            }
                            className="block w-full text-left px-3 py-2 rounded-md bg-white/8 hover:bg-[#8b0f0c]/40 border-l-2 border-[#e5b34c] text-xs text-[#f2e2c4] transition-colors cursor-pointer"
                          >
                            <div className="font-semibold text-[#f8df9c]">
                              {sub.title}
                            </div>
                            <div className="text-[11px] text-white/80 mt-0.5">
                              {sub.subtitle}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Tier 3: Sacred Kumkum & Gold Torana Architectural Trim */}
      <SacredTempleToranaFrieze />
    </header>
  );
}
