"use client";

import React, { useState } from "react";
import {
  Search,
  FileText,
  ArrowRight,
  Calendar,
  ExternalLink,
  Building2,
} from "lucide-react";
import { UPDATES_ROWS, PortalLinkItem, UpdateRow } from "@/data/portalData";

interface UpdatesTableProps {
  onSelectLink: (item: PortalLinkItem) => void;
}

type TabKey = "updates" | "notifications" | "tenders";
type ScopeKey = "all" | "recent" | "archive";

const TABS: { key: TabKey; label: string }[] = [
  { key: "updates", label: "Latest Updates" },
  { key: "notifications", label: "Notifications" },
  { key: "tenders", label: "Tenders" },
];

export default function UpdatesTable({ onSelectLink }: UpdatesTableProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("updates");
  const [scope, setScope] = useState<ScopeKey>("all");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const tabCounts = {
    updates: UPDATES_ROWS.filter((r) => r.category === "updates").length,
    notifications: UPDATES_ROWS.filter((r) => r.category === "notifications")
      .length,
    tenders: UPDATES_ROWS.filter((r) => r.category === "tenders").length,
  };

  const filteredRows = UPDATES_ROWS.filter((row) => {
    if (row.category !== activeTab) return false;
    if (
      activeTab === "updates" &&
      scope === "recent" &&
      !(row.date || "").includes("2026")
    ) {
      return false;
    }
    if (
      activeTab === "updates" &&
      scope === "archive" &&
      (row.date || "").includes("2026")
    ) {
      return false;
    }
    if (
      normalizedQuery &&
      !row.title.toLowerCase().includes(normalizedQuery) &&
      !(row.summary || "").toLowerCase().includes(normalizedQuery) &&
      !(row.department || "").toLowerCase().includes(normalizedQuery) &&
      !(row.referenceNo || "").toLowerCase().includes(normalizedQuery) &&
      !(row.date || "").toLowerCase().includes(normalizedQuery)
    ) {
      return false;
    }
    return true;
  });

  const handleOpenRow = (row: UpdateRow) => {
    onSelectLink({
      title: `Notice #${row.sno} — ${
        activeTab === "updates"
          ? "Latest Update"
          : activeTab === "notifications"
          ? "Notification"
          : "Tender Notice"
      }`,
      badge: row.referenceNo || row.department || "tirumala.org",
      summary: row.title,
      officialUrl: row.officialUrl,
      details: [
        row.summary || row.title,
        row.date ? `Published / Last Date: ${row.date}` : "",
        "Administrative Building: Tirumala Tirupati Devasthanams, K.T. Road, Tirupati – 517 501.",
      ].filter(Boolean),
    });
  };

  return (
    <section
      id="latest-updates"
      aria-label="Official Circulars, Notifications and Tenders"
      className="w-full bg-[#f9f5ef] py-10 sm:py-14 border-t border-[#dec6b0] scroll-mt-24"
    >
      <div className="ttd-shell">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#7b0406]">
              Official Updates, Notifications &amp; Active Tenders
            </h2>
            <p className="text-xs sm:text-sm text-[#524134] mt-0.5">
              Authentic circulars, recruitment notifications, and civil tenders
              published on tirumala.org.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#524134] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="updates-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notices, Roc No, tenders..."
              aria-label="Search circulars, notifications, or tenders"
              className="w-full min-h-[40px] pl-9 pr-3 py-1.5 text-xs rounded border border-[#cda888] bg-white text-[#1c140e] placeholder:text-[#6e5a49] focus:outline-none focus:border-[#a40609]"
            />
          </div>
        </div>

        {/* Classic tirumala.org Rounded-Top Tab Bar */}
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div
            role="tablist"
            aria-label="Official notice categories"
            className="flex flex-wrap items-end gap-1.5"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`min-h-[40px] px-4 sm:px-5 py-2 rounded-t-lg text-xs sm:text-[13px] font-bold border border-b-0 flex items-center gap-2 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#a40609] text-white border-[#a40609] shadow-xs"
                      : "bg-[#e5874f] hover:bg-[#d16c2d] text-white border-[#c86a30]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="text-[10.5px] px-1.5 py-0.2 rounded bg-black/20 tabular-nums">
                    {tabCounts[tab.key]}
                  </span>
                </button>
              );
            })}
          </div>

          {activeTab === "updates" && (
            <div className="flex items-center gap-1.5 pb-1.5">
              {(
                [
                  { id: "all", label: "All Circulars" },
                  { id: "recent", label: "2026 Releases" },
                  { id: "archive", label: "Earlier Archives" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScope(opt.id)}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors cursor-pointer ${
                    scope === opt.id
                      ? "bg-[#7b0406] text-white border-[#7b0406]"
                      : "bg-white text-[#524134] border-[#dec6b0] hover:border-[#c74a02]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Authentic tirumala.org Tabbed White Ledger with Alternating #f7e8e0 Rows */}
        <div className="bg-white border border-[#967f6d] rounded-b-md rounded-tr-md shadow-xs overflow-hidden">
          {filteredRows.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-3">
              <p className="text-sm text-[#524134]">
                No matching circulars found{query ? ` for "${query}"` : ""}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setScope("all");
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#fdf5ed] hover:bg-[#c74a02] hover:text-white text-[#7b0406] border border-[#c74a02] text-xs font-semibold cursor-pointer transition-colors"
              >
                Clear Search &amp; Reset Filters
              </button>
            </div>
          ) : (
            <>
              {/* Desktop & Tablet Institutional Table (mirrors .gridtb on tirumala.org) */}
              <div className="hidden md:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-[#e5874f] text-[#1c140e] border-b border-[#8b735f] text-xs font-bold uppercase tracking-wide">
                      <th className="py-2.5 px-3 w-16 text-center border-r border-[#c8723e]">
                        S.No
                      </th>
                      <th className="py-2.5 px-4 border-r border-[#c8723e]">
                        {activeTab === "tenders"
                          ? "Name of Work & Advertisement No."
                          : activeTab === "notifications"
                          ? "Notification Description & Roc. No."
                          : "Circular / Latest Update Description"}
                      </th>
                      <th className="py-2.5 px-3 w-44 border-r border-[#c8723e]">
                        Date / Reference
                      </th>
                      <th className="py-2.5 px-3 w-48 text-center">Document</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRows.map((row, idx) => (
                      <tr
                        key={`${row.category}-${row.sno}`}
                        className={`border-b border-[#d4c0af] transition-colors ${
                          idx % 2 === 0
                            ? "bg-[#f7e8e0]/85 hover:bg-[#f2dacb]"
                            : "bg-white hover:bg-[#fdf5ed]"
                        }`}
                      >
                        <td className="py-3 px-3 text-center text-xs font-bold text-[#7b0406] border-r border-[#d4c0af] tabular-nums align-top">
                          {row.sno}
                        </td>
                        <td className="py-3 px-4 text-[13px] text-[#1c140e] leading-relaxed border-r border-[#d4c0af] align-top">
                          <div className="font-medium">{row.title}</div>
                          {(row.referenceNo || row.department) && (
                            <div className="text-[11px] font-semibold text-[#7b0406] mt-1 flex items-center gap-1">
                              <Building2 className="w-3 h-3 shrink-0" />
                              <span>{row.referenceNo || row.department}</span>
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-3 text-xs text-[#524134] tabular-nums border-r border-[#d4c0af] align-top whitespace-nowrap">
                          {row.date ? (
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-[#c74a02]" />
                              {row.date}
                            </span>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="py-3 px-3 text-center align-top">
                          <div className="flex flex-wrap items-center justify-center gap-1.5">
                            {row.officialUrl && (
                              <a
                                href={row.officialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-bold text-[#0c4a8a] hover:text-[#a40609] underline"
                              >
                                <span>{row.actionLabel || "View"}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => handleOpenRow(row)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded bg-[#7b0406] hover:bg-[#5e0304] text-white cursor-pointer"
                            >
                              <span>Summary</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Clean Mobile Stacked Cards (<768px) */}
              <div className="md:hidden divide-y divide-[#d4c0af]">
                {filteredRows.map((row, idx) => (
                  <div
                    key={`${row.category}-${row.sno}`}
                    className={`p-4 space-y-2 ${
                      idx % 2 === 0 ? "bg-[#f7e8e0]/75" : "bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="px-2 py-0.5 rounded bg-[#a40609] text-white text-[11px] font-bold tabular-nums shrink-0 mt-0.5">
                        #{row.sno}
                      </span>
                      <p className="text-xs text-[#1c140e] leading-relaxed font-medium">
                        {row.title}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#524134] tabular-nums">
                      {(row.referenceNo || row.department) && (
                        <span className="font-semibold text-[#7b0406]">
                          {row.referenceNo || row.department}
                        </span>
                      )}
                      {row.date && <span>{row.date}</span>}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {row.officialUrl && (
                        <a
                          href={row.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded bg-white border border-[#c74a02] text-[#7b0406]"
                        >
                          <span>{row.actionLabel || "View"}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => handleOpenRow(row)}
                        className="min-h-[38px] inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded bg-[#7b0406] text-white cursor-pointer"
                      >
                        <span>Summary</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="bg-[#fdf7f0] border-t border-[#d4c0af] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#524134]">
            <span className="flex items-center gap-1.5 tabular-nums">
              <FileText className="w-3.5 h-3.5 text-[#c74a02]" />
              Showing <strong>{filteredRows.length}</strong> official records from
              tirumala.org
            </span>
            <a
              href="https://www.tirumala.org/TenderDepartmentDetails.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#7b0406] hover:underline inline-flex items-center gap-1"
            >
              <span>More Official Archives</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
