import React from "react";

export function GopuramWireframe({
  className = "w-10 h-10",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 58"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 4 L34 9 L30 9 Z M25 10 H39 V14 H25 Z M21 15 H43 V20 H21 Z M17 21 H47 V27 H17 Z M13 28 H51 V36 H13 Z M9 37 H55 V53 H9 Z"
        stroke="#dfb15b"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M27 53 V41 Q32 37 37 41 V53"
        stroke="#dfb15b"
        strokeWidth="1.25"
      />
      <line x1="20" y1="37" x2="20" y2="53" stroke="#dfb15b" strokeWidth="1" opacity="0.7" />
      <line x1="44" y1="37" x2="44" y2="53" stroke="#dfb15b" strokeWidth="1" opacity="0.7" />
      <line x1="4" y1="53" x2="60" y2="53" stroke="#dfb15b" strokeWidth="1.4" />
    </svg>
  );
}

export function OrnateGoldDivider({
  className = "w-44",
}: {
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#cfa047]" />
      <span className="w-1.5 h-1.5 rounded-full bg-[#cfa047]" />
      <span className="w-2.5 h-2.5 rotate-45 border border-[#cfa047] bg-[#dfb15b]/25" />
      <span className="w-1.5 h-1.5 rounded-full bg-[#cfa047]" />
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#cfa047]" />
    </div>
  );
}

export function SacredTempleToranaFrieze() {
  return (
    <div
      aria-hidden="true"
      className="w-full h-[6px] relative overflow-hidden bg-gradient-to-r from-[#5a0709] via-[#9e2708] to-[#5a0709] border-t border-[#f3cd7a]/65 border-b border-[#b88424]/70"
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0px, transparent 14px, rgba(247, 217, 136, 0.75) 14px, rgba(247, 217, 136, 0.75) 16px, transparent 16px, transparent 22px, rgba(223, 177, 91, 0.45) 22px, rgba(223, 177, 91, 0.45) 24px)",
        }}
      />
    </div>
  );
}

export function SacredTilakMotif({
  className = "w-3.5 h-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6.5 4.5C6.5 11.5 7.5 15.5 12 18.5C16.5 15.5 17.5 11.5 17.5 4.5"
        stroke="#f5dfb1"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M12 6.5V16"
        stroke="#ff6b35"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="20.5" r="1.2" fill="#dfb15b" />
    </svg>
  );
}
