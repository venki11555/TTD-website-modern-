import { NextResponse } from "next/server";
import {
  INITIAL_SSD_STATUS,
  INITIAL_DAY_SCHEDULES,
  INITIAL_VISITOR_STATS,
  TICKER_MESSAGES,
  ScheduleSlot,
} from "@/data/portalData";

// GitHub Pages serves a static export, so this payload is generated at build time.
export const dynamic = "force-static";

function stripHtml(input: string): string {
  return input
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function classifyPeriod(timeStr: string): ScheduleSlot["period"] {
  const match = timeStr.match(/(\d{1,2})[:.]\d{2}/);
  if (!match) return "Night";
  const hour = Number.parseInt(match[1], 10);
  if (hour >= 2 && hour < 6) return "Dawn";
  if (hour >= 6 && hour < 12) return "Morning";
  if (hour >= 12 && hour < 17) return "Afternoon";
  if (hour >= 17 && hour < 20) return "Evening";
  return "Night";
}

export async function GET() {
  try {
    const res = await fetch("https://www.tirumala.org/", {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; TTD-Portal-Sync/1.0)",
      },
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const html = await res.text();

    // Parse SSD Status
    const ssdIdx = html.indexOf("Slotted Sarva Darshan");
    let ssd = INITIAL_SSD_STATUS;
    if (ssdIdx > -1) {
      const ssdText = stripHtml(html.slice(ssdIdx, ssdIdx + 1800));
      const slotMatch = ssdText.match(/Running Slot:\s*(\S+)\s+on\s+([0-9A-Za-z-]+)/i);
      const balMatch = ssdText.match(/Balance tickets for\s+[0-9A-Za-z-]+:\s*(\d+)/i);
      if (slotMatch) {
        ssd = {
          runningSlot: slotMatch[1],
          date: slotMatch[2],
          balanceTickets: balMatch ? balMatch[1] : INITIAL_SSD_STATUS.balanceTickets,
          note: INITIAL_SSD_STATUS.note,
        };
      }
    }

    // Parse Visitor Stats
    const visitorIdx = html.indexOf("Total Visitors");
    let visitors = INITIAL_VISITOR_STATS;
    if (visitorIdx > -1) {
      const visText = stripHtml(html.slice(visitorIdx, visitorIdx + 500));
      const totalM = visText.match(/Total Visitors\s*:\s*(\d+)/i);
      const todayM = visText.match(/Today'?s Visitors\s*:\s*(\d+)/i);
      if (totalM || todayM) {
        visitors = {
          total: totalM ? totalM[1] : INITIAL_VISITOR_STATS.total,
          today: todayM ? todayM[1] : INITIAL_VISITOR_STATS.today,
        };
      }
    }

    // Parse Flash News
    const flashMatch = html.match(/Flash News[\s\S]{0,600}/i);
    let flashNews = TICKER_MESSAGES[0];
    if (flashMatch) {
      const cleaned = stripHtml(flashMatch[0]).split("|")[0].trim();
      if (cleaned.length > 25) flashNews = cleaned;
    }

    // Parse Today's Schedule
    let todaySchedule = INITIAL_DAY_SCHEDULES[0];
    const schedIdx = html.indexOf("Day Schedules");
    if (schedIdx > -1) {
      const block = html.slice(schedIdx, schedIdx + 6500);
      const dateMatch = stripHtml(block).match(/(\d{2}-\d{2}-\d{4}\s*,\s*[A-Za-z]+)/);
      const rowMatches = [...block.matchAll(/<tr[\s\S]*?<\/tr>/gi)]
        .map((r) => stripHtml(r[0]))
        .filter(Boolean);

      const slots: ScheduleSlot[] = [];
      for (let i = 0; i < rowMatches.length - 1; i++) {
        if (/\d{2}:\d{2}.*hrs/i.test(rowMatches[i]) && !/\d{2}:\d{2}.*hrs/i.test(rowMatches[i + 1])) {
          const time = rowMatches[i];
          const activity = rowMatches[i + 1];
          if (!slots.some((s) => s.time === time && s.activity === activity)) {
            slots.push({ time, activity, period: classifyPeriod(time) });
          }
        }
      }

      if (slots.length >= 4 && dateMatch) {
        todaySchedule = {
          shortLabel: dateMatch[1].split(",")[0].trim(),
          dateLabel: dateMatch[1],
          slots,
        };
      }
    }

    return NextResponse.json({
      source: "live",
      fetchedAt: new Date().toISOString(),
      ssd,
      visitors,
      flashNews,
      todaySchedule,
    });
  } catch {
    return NextResponse.json({
      source: "snapshot",
      fetchedAt: new Date().toISOString(),
      ssd: INITIAL_SSD_STATUS,
      visitors: INITIAL_VISITOR_STATS,
      flashNews: TICKER_MESSAGES[0],
      todaySchedule: INITIAL_DAY_SCHEDULES[0],
    });
  }
}
