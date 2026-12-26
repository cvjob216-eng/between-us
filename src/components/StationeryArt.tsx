"use client";

import React from "react";
import {
  EnvelopeOption,
  PaperOption,
  StampOption,
  WaxSealOption,
  getEnvelopeById,
  getPaperById,
  getStampById,
  getWaxSealById,
} from "@/lib/catalog";

export function WaxSealSvg({
  sealId,
  size = 56,
  className = "",
  breaking = false,
}: {
  sealId: string;
  size?: number;
  className?: string;
  breaking?: boolean;
}) {
  const seal: WaxSealOption = getWaxSealById(sealId);
  const gradId = `wax-grad-${seal.id}-${size}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`${breaking ? "animate-seal-break" : ""} drop-shadow-[0_4px_6px_rgba(53,39,31,0.35)] ${className}`}
      aria-label={seal.nameEn}
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor={seal.highlightHex} />
          <stop offset="55%" stopColor={seal.colorHex} />
          <stop offset="100%" stopColor={seal.shadowHex} />
        </radialGradient>
      </defs>

      {/* Organic melted wax silhouette */}
      <path
        d="M50 5 C62 4, 72 11, 81 17 C89 23, 95 34, 94 46 C96 58, 91 71, 82 80 C73 89, 63 95, 51 94 C39 96, 26 90, 18 81 C10 72, 5 61, 7 49 C5 37, 11 25, 19 17 C27 9, 38 6, 50 5 Z"
        fill={`url(#${gradId})`}
      />

      {/* Inner pressed rim */}
      <circle
        cx="50"
        cy="50"
        r="32"
        fill="none"
        stroke={seal.shadowHex}
        strokeWidth="2.5"
        opacity="0.7"
      />
      <circle
        cx="50"
        cy="50"
        r="29"
        fill="none"
        stroke={seal.highlightHex}
        strokeWidth="1"
        opacity="0.55"
      />

      {/* Embossed symbol */}
      {seal.symbol === "heart" && (
        <path
          d="M50 66 C50 66 32 54 32 42 C32 36 37 32 42 32 C46 32 49 35 50 38 C51 35 54 32 58 32 C63 32 68 36 68 42 C68 54 50 66 50 66 Z"
          fill={seal.shadowHex}
          stroke={seal.highlightHex}
          strokeWidth="1.2"
        />
      )}

      {seal.symbol === "flower" && (
        <g fill={seal.shadowHex} stroke={seal.highlightHex} strokeWidth="0.9">
          <circle cx="50" cy="36" r="7" />
          <circle cx="63" cy="46" r="7" />
          <circle cx="58" cy="61" r="7" />
          <circle cx="42" cy="61" r="7" />
          <circle cx="37" cy="46" r="7" />
          <circle cx="50" cy="50" r="5" fill={seal.highlightHex} />
        </g>
      )}

      {seal.symbol === "star" && (
        <polygon
          points="50,30 55,43 69,43 58,52 62,66 50,57 38,66 42,52 31,43 45,43"
          fill={seal.shadowHex}
          stroke={seal.highlightHex}
          strokeWidth="1.2"
        />
      )}

      {seal.symbol === "crescent" && (
        <path
          d="M57 33 A17 17 0 1 0 65 62 A13 13 0 1 1 57 33 Z"
          fill={seal.shadowHex}
          stroke={seal.highlightHex}
          strokeWidth="1"
        />
      )}

      {seal.symbol === "crown" && (
        <path
          d="M32 60 L35 40 L44 50 L50 36 L56 50 L65 40 L68 60 Z M32 63 H68"
          fill={seal.shadowHex}
          stroke={seal.highlightHex}
          strokeWidth="1.2"
        />
      )}

      {seal.symbol === "rose" && (
        <g
          fill="none"
          stroke={seal.highlightHex}
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <circle cx="50" cy="45" r="15" fill={seal.shadowHex} />
          <path d="M50 35c-8 0-8 10 0 10 8 0 8 10 0 10-7 0-11-7-7-13m7 24V57m0 9c-7-8-14-6-17 0 7 5 13 4 17 0Zm0-4c6-8 13-7 17-1-6 6-12 6-17 1Z" />
          <path d="M36 37q2-8 10-10m18 10q-2-8-10-10" strokeWidth="1" />
        </g>
      )}

      {seal.symbol === "laurel" && (
        <g fill={seal.shadowHex} stroke={seal.highlightHex} strokeWidth="1">
          <path d="M49 71C29 61 24 42 31 27c9 4 16 12 19 23 3-11 10-19 19-23 7 15 2 34-18 44Z" />
          <path d="M50 68V34m-1 27L37 48m14 7 11-13" fill="none" strokeWidth="2" />
          <path d="M37 48q-10-2-10-11 9 1 10 11Zm14-7q-1-10 7-14 4 8-7 14Zm-1 14q10-2 14-10 4 9-14 10Zm-12-7q-2-9-10-10-1 9 10 10Z" />
        </g>
      )}

      {seal.symbol === "monogram" && (
        <g fill="none" stroke={seal.highlightHex}>
          <path d="M50 27c-12 0-19 10-19 23s7 23 19 23 19-10 19-23-7-23-19-23Z" strokeWidth="2" />
          <path d="M50 31c-10 0-15 8-15 19s5 19 15 19 15-8 15-19-5-19-15-19Z" strokeWidth="1" />
          <text
            x="50"
            y="60"
            textAnchor="middle"
            fontFamily="serif"
            fontSize="36"
            fontStyle="italic"
            fill={seal.shadowHex}
            stroke={seal.highlightHex}
            strokeWidth="0.7"
          >
            B
          </text>
        </g>
      )}

      {seal.symbol === "lily" && (
        <g
          fill={seal.shadowHex}
          stroke={seal.highlightHex}
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M48 68V49c-20 1-23-15-12-27 7 6 12 13 14 23 2-11 8-19 16-24 10 15 6 29-14 29v18" />
          <path d="M48 52c-13-12-22-11-29-4 6 11 16 13 29 8m4-4c13-12 22-11 29-4-6 11-16 13-29 8" />
          <path d="M38 72h24" fill="none" />
        </g>
      )}

      {seal.symbol === "fleur-de-lis" && (
        <g
          fill={seal.shadowHex}
          stroke={seal.highlightHex}
          strokeWidth="1.6"
          strokeLinejoin="round"
        >
          <path d="M50 70V45c-16 0-20-12-13-25 7 5 11 10 13 18 2-8 6-13 13-18 7 13 3 25-13 25m-2-7C37 30 38 21 50 12c12 9 13 18 2 26m-17 9c0 9 6 14 15 14s15-5 15-14" />
          <path d="M39 70h22" fill="none" />
        </g>
      )}

      {seal.symbol === "key" && (
        <g fill="none" stroke={seal.highlightHex} strokeWidth="4" strokeLinecap="round">
          <circle cx="37" cy="41" r="11" fill={seal.shadowHex} />
          <circle cx="37" cy="41" r="4" strokeWidth="2" />
          <path d="m45 49 20 20m-8-8 7-7m-13 1 7-7" />
          <path d="M27 27q10-9 20 0" strokeWidth="1.4" />
        </g>
      )}

      {seal.symbol === "dove" && (
        <g
          fill={seal.shadowHex}
          stroke={seal.highlightHex}
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M23 53c7-17 21-23 34-17l-8 10 22 4-15 6c-5 9-18 13-33-3Z" />
          <path d="M42 48c-2-13 4-21 12-24 3 10-1 19-12 24Zm-6 7q9-3 17 2" fill="none" />
          <circle cx="59" cy="41" r="1.5" fill={seal.highlightHex} />
          <path d="m72 50 7-3-2 6" />
        </g>
      )}

      {seal.symbol === "rosette" && (
        <g fill={seal.shadowHex} stroke={seal.highlightHex} strokeWidth="1">
          {Array.from({ length: 8 }, (_, index) => (
            <ellipse
              key={index}
              cx="50"
              cy="35"
              rx="7"
              ry="14"
              transform={`rotate(${index * 45} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="10" fill={seal.highlightHex} />
          <circle cx="50" cy="50" r="5" fill={seal.shadowHex} />
        </g>
      )}

      {seal.symbol === "fern" && (
        <g fill="none" stroke={seal.highlightHex} strokeWidth="2" strokeLinecap="round">
          <path d="M35 73c14-17 22-32 31-49M41 65l-14-2m19-7-12-8m17 1-4-13m-7 32 16-4m-9-9 15-5m-8-9 12-4" />
          <path d="M35 73c8-2 15-2 22 0" stroke={seal.shadowHex} />
          <circle cx="68" cy="22" r="2" fill={seal.highlightHex} />
        </g>
      )}
    </svg>
  );
}

export function StampSvg({
  stampId,
  width = 64,
  className = "",
}: {
  stampId: string;
  width?: number;
  className?: string;
}) {
  const stamp: StampOption = getStampById(stampId);
  const height = Math.round(width * 1.22);

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-between select-none shadow-sm ${className}`}
      style={{
        width,
        height,
        backgroundColor: stamp.inkHex,
        backgroundImage: `radial-gradient(circle, ${stamp.bgHex} 2.5px, transparent 2.9px)`,
        backgroundSize: "8px 8px",
        border: 0,
        padding: 3,
      }}
    >
      <div
        className="w-full h-full flex flex-col items-center justify-between p-1.5"
        style={{
          border: `1px solid ${stamp.inkHex}88`,
          backgroundColor: stamp.bgHex,
        }}
      >
        <span
          className="text-[7px] tracking-[0.18em] font-semibold uppercase leading-none"
          style={{ color: stamp.inkHex }}
        >
          {stamp.category === "botanical"
            ? "FLORA"
            : stamp.category === "romantic"
              ? "AMOUR"
              : stamp.category === "occasion"
                ? "SOUVENIR"
                : "POSTE"}
        </span>

        <svg
          viewBox="0 0 40 40"
          className="h-8 w-8"
          style={{ color: stamp.inkHex }}
        >
          {stamp.motif === "rose" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="20" cy="16" r="7" />
              <path d="M16 14 C18 11, 22 11, 24 14 C23 18, 17 18, 16 14 Z" />
              <path d="M20 23 V35 M20 28 L14 25 M20 30 L26 27" />
            </g>
          )}
          {stamp.motif === "heart" && (
            <path
              d="M20 31 C20 31 8 23 8 15 C8 11 11 8 15 8 C17.5 8 19.5 10 20 12 C20.5 10 22.5 8 25 8 C29 8 32 11 32 15 C32 23 20 31 20 31 Z"
              fill="currentColor"
              opacity="0.82"
            />
          )}
          {stamp.motif === "quill" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M30 8 C20 10, 13 18, 10 32 L14 26 C21 24, 28 17, 30 8 Z" />
              <path d="M10 32 L18 20" />
            </g>
          )}
          {stamp.motif === "paris" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M20 6 L16 24 L12 34 M20 6 L24 24 L28 34 M14 24 H26 M15 18 H25 M16 34 C16 30, 24 30, 24 34" />
            </g>
          )}
          {stamp.motif === "cairo" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.6">
              <polygon points="8,32 17,14 26,32" />
              <polygon points="20,32 27,19 34,32" />
              <circle cx="29" cy="11" r="3" />
            </g>
          )}
          {stamp.motif === "moon" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M24 10 A10 10 0 1 0 28 27 A8 8 0 1 1 24 10 Z" fill="currentColor" opacity="0.75" />
              <circle cx="27" cy="14" r="1.2" fill="currentColor" />
            </g>
          )}
          {stamp.motif === "anniversary" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="20" cy="20" r="10" />
              <polygon points="20,12 22,18 28,18 23,21 25,27 20,23 15,27 17,21 12,18 18,18" fill="currentColor" />
            </g>
          )}
          {stamp.motif === "dove" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M10 24 C14 14, 24 12, 31 15 C26 19, 25 26, 17 28 C14 28, 12 26, 10 24 Z" />
              <path d="M18 16 C15 11, 10 10, 8 13 C11 16, 14 18, 17 19" />
            </g>
          )}
          {stamp.motif === "rose-bouquet" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.25">
              <path d="M20 35V22M20 30c-5-1-8-4-9-8 5 0 8 2 9 6M20 28c5-1 8-4 9-8-5 0-8 2-9 6" />
              <circle cx="15" cy="13" r="5" />
              <circle cx="25" cy="13" r="5" />
              <circle cx="20" cy="9" r="5" />
              <path d="M18 8c1-2 3-2 4 0-1 2-3 2-4 0Z" />
            </g>
          )}
          {stamp.motif === "forget-me-not" && (
            <g fill="currentColor">
              {[0, 72, 144, 216, 288].map((angle) => (
                <ellipse
                  key={angle}
                  cx="20"
                  cy="12"
                  rx="3.5"
                  ry="6"
                  transform={`rotate(${angle} 20 20)`}
                />
              ))}
              <circle cx="20" cy="20" r="2.5" fill={stamp.bgHex} />
              <path d="M20 22v13m0-7-5-3m5 5 5-3" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </g>
          )}
          {stamp.motif === "olive-branch" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 34C17 27 23 18 31 7M14 29c-4-5-4-8-3-10 4 1 6 4 6 7m1-3c-1-6 0-9 2-11 3 3 3 7 1 10m2-3c1-5 4-7 7-8 1 4-1 7-5 10m-9 5c4-2 8-2 10 0-2 4-5 5-9 3" />
            </g>
          )}
          {stamp.motif === "fern" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M12 35C18 25 24 16 30 6M15 30l-5-5m8 0-4-7m8 2-1-7m-5 17 7-4m-3-5 7-4m-13 14 8 1" />
            </g>
          )}
          {stamp.motif === "ivy" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M9 34C19 27 24 17 31 7M15 29c-8 0-9-5-8-9 5 0 8 3 8 9Zm7-9c-7-3-6-8-3-11 4 3 5 7 3 11Zm4-5c0-7 4-9 8-8 0 5-3 8-8 8Z" />
            </g>
          )}
          {stamp.motif === "post-horn" && (
            <g fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 10c0 13 3 18 12 18h5m-17-9H9v-6h4m12 15 5-3m-5 3 5 3" />
              <circle cx="12" cy="16" r="4" />
            </g>
          )}
          {stamp.motif === "postbox" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M10 16h20v18H10zM8 16h24l-3-7H12Zm12-4v3m-6 7h12m-12 4h12" />
              <path d="M16 29h8" />
            </g>
          )}
          {stamp.motif === "penny-black" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.25">
              <circle cx="20" cy="20" r="14" />
              <circle cx="20" cy="20" r="11" />
              <path d="M11 11h18v18H11zM15 25c0-7 2-11 5-11s5 4 5 11m-9-4h8" />
            </g>
          )}
          {stamp.motif === "victorian-cameo" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M20 5 31 11v18l-11 6L9 29V11Z" />
              <ellipse cx="20" cy="20" rx="7" ry="10" />
              <path d="M18 14c4 0 6 3 4 6l3 3-2 2h-6l2-4-3-2 2-2Z" fill="currentColor" />
            </g>
          )}
          {stamp.motif === "fleur-de-lis" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 34V20m0-1c-8 0-10-6-8-11 4 2 7 5 8 10 1-5 4-8 8-10 2 5 0 11-8 11Zm-1-9c-5-4-4-8 1-12 5 4 6 8 1 12m-8 7c0 4 3 6 7 6s7-2 7-6" />
            </g>
          )}
          {stamp.motif === "ornate-key" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="14" cy="15" r="6" />
              <circle cx="14" cy="15" r="2" />
              <path d="m19 19 12 12m-5-5 4-4m-7 1 4-4" />
            </g>
          )}
          {stamp.motif === "constellation" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="m9 28 7-15 7 8 8-10m-15 2 9 18 6-10" />
              <circle cx="9" cy="28" r="2" fill="currentColor" />
              <circle cx="16" cy="13" r="2" fill="currentColor" />
              <circle cx="23" cy="21" r="2" fill="currentColor" />
              <circle cx="31" cy="11" r="2" fill="currentColor" />
              <circle cx="25" cy="31" r="2" fill="currentColor" />
            </g>
          )}
          {stamp.motif === "wedding-doves" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M7 22c4-8 10-9 15-4l-5 4 5 3c-6 4-11 3-15-3Zm26 0c-4-8-10-9-15-4l5 4-5 3c6 4 11 3 15-3ZM19 18l1-5 3 5m-8 10h10" />
              <path d="m13 17-4-3m18 3 4-3" />
            </g>
          )}
          {stamp.motif === "birthday-cake" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M9 23h22v11H9zM7 23c0-4 5-4 5 0 0-4 5-4 5 0 0-4 5-4 5 0 0-4 5-4 5 0 0-4 5-4 5 0M14 17v-5m6 5V9m6 8v-5" />
              <path d="M14 10c-2-2 2-3 0-5m6 2c-2-2 2-3 0-5m6 8c-2-2 2-3 0-5" />
            </g>
          )}
          {stamp.motif === "love-letter" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="8" y="10" width="24" height="20" rx="1" />
              <path d="m9 12 11 9 11-9" />
              <path d="M20 30s-6-4-6-8c0-3 4-4 6-1 2-3 6-2 6 1 0 4-6 8-6 8Z" fill="currentColor" />
            </g>
          )}
          {stamp.motif === "lily" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M20 35V22m0-1C9 21 9 13 14 8c3 3 5 6 6 11 1-6 4-10 8-12 4 7 1 14-8 14Zm-1-2c-6-6-10-5-13-2 2 5 7 6 13 4m2-2c6-6 10-5 13-2-2 5-7 6-13 4" />
            </g>
          )}
          {stamp.motif === "poppy" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M20 22v13m0-12C9 23 8 14 14 11c2 0 4 2 6 6 2-4 4-6 6-6 6 3 5 12-6 12Z" />
              <circle cx="20" cy="19" r="3" fill="currentColor" />
              <path d="M20 29c-4-4-7-3-9-1 2 4 5 5 9 3m0-2c4-4 7-3 9-1-2 4-5 5-9 3" />
            </g>
          )}
          {stamp.motif === "butterfly" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 18c-7-11-14-8-12 0 1 4 5 6 12 5-7 2-9 8-4 10 4 1 6-4 4-9m0-6c7-11 14-8 12 0-1 4-5 6-12 5 7 2 9 8 4 10-4 1-6-4-4-9m0-6v18m-1-18-3-4m5 4 3-4" />
            </g>
          )}
          {stamp.motif === "monogram" && (
            <g fill="none" stroke="currentColor">
              <circle cx="20" cy="20" r="14" strokeWidth="1.5" />
              <circle cx="20" cy="20" r="11" strokeWidth="0.7" />
              <text x="20" y="26" textAnchor="middle" fontFamily="serif" fontSize="19" fill="currentColor" stroke="none">B</text>
            </g>
          )}
          {stamp.motif === "pocket-watch" && (
            <g fill="none" stroke="currentColor" strokeWidth="1.4">
              <circle cx="20" cy="22" r="11" />
              <circle cx="20" cy="22" r="8" />
              <path d="M18 11V7h4v4m-2-4V4m0 18 4-4m-4 4v-5m0 5h4m-14-9-3-3m24 3 3-3" />
            </g>
          )}
        </svg>

        <span
          className="text-[6.5px] tracking-wider font-medium leading-none truncate max-w-full"
          style={{ color: stamp.inkHex }}
        >
          {stamp.postmarkText}
        </span>
      </div>
    </div>
  );
}

export function EnvelopeVisual({
  envelopeId,
  stampId,
  waxSealId,
  recipientLabel,
  symbolicAddress,
  envelopeNote,
  isOpen = false,
  breakingSeal = false,
  onSealClick,
  compact = false,
  dir = "rtl",
  className = "",
}: {
  envelopeId: string;
  stampId: string;
  waxSealId: string;
  recipientLabel?: string;
  symbolicAddress?: string;
  envelopeNote?: string;
  isOpen?: boolean;
  breakingSeal?: boolean;
  onSealClick?: () => void;
  compact?: boolean;
  dir?: "rtl" | "ltr";
  className?: string;
}) {
  const env: EnvelopeOption = getEnvelopeById(envelopeId);

  return (
    <div
      className={`relative rounded-sm overflow-hidden transition-all duration-500 ${compact ? "p-4" : "p-6 sm:p-8"} ${className}`}
      style={{
        backgroundColor: env.paperHex,
        backgroundImage:
          env.style === "parchment"
            ? "radial-gradient(ellipse at center, transparent 42%, rgba(92, 61, 34, 0.14) 100%)"
            : env.style === "burgundy"
              ? "linear-gradient(145deg, rgba(255,255,255,0.3), transparent 45%, rgba(79,28,35,0.12))"
              : env.style === "olive"
                ? "linear-gradient(135deg, rgba(83,100,72,0.12), transparent 48%, rgba(255,255,255,0.2))"
                : env.style === "midnight"
                  ? "radial-gradient(circle at 16% 18%, rgba(255,255,255,0.34), transparent 1.5px), radial-gradient(circle at 82% 70%, rgba(52,73,98,0.12), transparent 30%)"
                  : env.style === "cream"
                    ? "linear-gradient(115deg, rgba(255,255,255,0.3), transparent 55%, rgba(163,138,99,0.12))"
                    : env.style === "victorian"
                      ? "repeating-linear-gradient(45deg, transparent 0 18px, rgba(108,75,72,0.035) 18px 19px)"
                      : env.style === "blush"
                        ? "radial-gradient(ellipse at 50% 20%, rgba(255,255,255,0.36), transparent 68%)"
                        : env.style === "botanical"
                          ? "linear-gradient(145deg, rgba(120,59,67,0.05), transparent 48%, rgba(120,59,67,0.12))"
                          : undefined,
        border: `1.5px solid ${env.trimHex}88`,
        boxShadow:
          "0 14px 30px rgba(53, 39, 31, 0.16), inset 0 0 32px rgba(121, 92, 67, 0.12)",
      }}
    >
      {/* Airmail vintage diagonal border if airmail style */}
      {env.style === "airmail" && (
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #783B43 0 8px, transparent 8px 16px, #4B5E72 16px 24px, transparent 24px 32px)",
            maskImage:
              "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            padding: 6,
            maskComposite: "exclude",
            WebkitMaskComposite: "xor",
          }}
        />
      )}

      {/* Floral corner etching if floral style */}
      {env.style === "floral" && (
        <svg
          className="absolute bottom-2 left-2 w-20 h-20 opacity-25 pointer-events-none"
          viewBox="0 0 80 80"
          fill="none"
          stroke={env.trimHex}
          strokeWidth="1.2"
        >
          <path d="M10 70 C24 55, 35 42, 56 26" />
          <circle cx="32" cy="48" r="7" />
          <circle cx="48" cy="33" r="5" />
          <path d="M18 60 C12 52, 16 44, 24 46" />
        </svg>
      )}

      {env.ornament && <EnvelopeOrnament envelope={env} />}

      {/* Top flap visual */}
      <div
        className={`absolute top-0 left-0 right-0 pointer-events-none transition-transform duration-700 origin-top ${
          isOpen ? "-translate-y-4 opacity-40" : ""
        }`}
        style={{ height: compact ? "46%" : "48%" }}
      >
        <svg
          viewBox="0 0 400 140"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <polygon
            points="0,0 400,0 200,128"
            fill={env.flapHex}
            stroke={env.trimHex}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Postage Stamp + Postmark Circle */}
      <div
        className={`relative z-10 flex items-start justify-between ${
          dir === "rtl" ? "flex-row" : "flex-row-reverse"
        }`}
      >
        <div className="flex items-center gap-2">
          <StampSvg stampId={stampId} width={compact ? 48 : 60} />
          {!compact && (
            <svg
              width="52"
              height="52"
              viewBox="0 0 60 60"
              className="opacity-35 pointer-events-none"
            >
              <circle
                cx="30"
                cy="30"
                r="22"
                fill="none"
                stroke="#35271F"
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />
              <path
                d="M6 26 Q20 20 34 26 T56 26 M6 34 Q20 28 34 34 T56 34"
                fill="none"
                stroke="#35271F"
                strokeWidth="0.9"
              />
            </svg>
          )}
        </div>
        <span
          className="text-[11px] tracking-widest uppercase opacity-60 font-serif"
          style={{ color: "#35271F" }}
        >
          {env.style === "airmail" ? "PAR AVION" : "COURRIER PRIVÉ"}
        </span>
      </div>

      {/* Center Wax Seal */}
      <div className="relative z-20 flex justify-center my-2 sm:my-4">
        {onSealClick ? (
          <button
            type="button"
            onClick={onSealClick}
            className="group focus:outline-none transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            aria-label="Wax seal"
          >
            <WaxSealSvg
              sealId={waxSealId}
              size={compact ? 48 : 68}
              breaking={breakingSeal}
            />
          </button>
        ) : (
          <WaxSealSvg
            sealId={waxSealId}
            size={compact ? 46 : 62}
            breaking={breakingSeal}
          />
        )}
      </div>

      {/* Recipient Name & Symbolic Address */}
      <div className="relative z-10 text-center space-y-1 pt-1">
        <p
          className={`${compact ? "text-lg" : "text-2xl"} font-semibold text-[#35271F]`}
          style={{ fontFamily: "var(--font-amiri), var(--font-cormorant), serif" }}
        >
          {recipientLabel || "إليك"}
        </p>
        {symbolicAddress && (
          <p className="text-xs sm:text-sm text-[#795C43] italic">
            {symbolicAddress}
          </p>
        )}
        {envelopeNote && (
          <p className="text-xs text-[#783B43] font-medium pt-0.5">
            ✦ {envelopeNote}
          </p>
        )}
      </div>
    </div>
  );
}

export function EnvelopeDieline({
  envelopeId,
  recipientLabel,
  senderName,
  symbolicAddress,
  envelopeNote,
  direction,
  cutLabel,
  foldLabel,
}: {
  envelopeId: string;
  recipientLabel: string;
  senderName: string;
  symbolicAddress: string;
  envelopeNote: string;
  direction: "rtl" | "ltr";
  cutLabel: string;
  foldLabel: string;
}) {
  const envelope = getEnvelopeById(envelopeId);

  return (
    <svg
      className="pdf-envelope-art"
      viewBox="0 0 210 297"
      role="img"
      aria-label={cutLabel}
    >
      <rect width="210" height="297" fill="#fffdf8" />
      <path
        d="M105 20 185 82 205 95 205 174 185 187 105 274 25 187 5 174 5 95 25 82Z"
        fill={envelope.paperHex}
        stroke={envelope.trimHex}
        strokeWidth="0.7"
      />
      <path
        d="M25 82 105 140 185 82 105 20Z"
        fill={envelope.flapHex}
      />
      <path
        d="M25 187 105 130 185 187 105 274Z"
        fill={envelope.innerHex}
        opacity="0.68"
      />
      <path
        d="M25 82H185M25 187H185M25 82 105 140 185 82M25 187 105 130 185 187M25 82V187M185 82V187"
        fill="none"
        stroke={envelope.trimHex}
        strokeWidth="0.5"
        strokeDasharray="2 1.5"
      />
      {envelope.ornament === "gothic" && (
        <path
          d="M52 177V123q0-35 24-48 24 13 24 48v54m32 0V123q0-35 24-48 24 13 24 48v54M83 122q22-21 44 0-22 21-44 0Z"
          fill="none"
          stroke={envelope.trimHex}
          strokeWidth="1.2"
          opacity="0.42"
        />
      )}
      {envelope.ornament === "night-sky" && (
        <g fill={envelope.trimHex} opacity="0.55">
          <circle cx="63" cy="112" r="1.3" />
          <circle cx="147" cy="104" r="1.3" />
          <circle cx="76" cy="157" r="1.3" />
          <circle cx="163" cy="158" r="1.3" />
          <path d="m88 91 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Zm33 59 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z" />
        </g>
      )}
      {envelope.ornament === "herbarium" && (
        <g
          fill="none"
          stroke={envelope.trimHex}
          strokeWidth="1.2"
          opacity="0.52"
        >
          <path d="M49 171q22-20 39-48m73 48q-22-20-39-48" />
          <path d="M63 157q-14-1-12-12 11 0 12 12Zm13-16q-13-5-8-13 10 4 8 13Zm-2 1q13-5 8-13-10 4-8 13Zm55 15q14-1 12-12-11 0-12 12Zm-13-16q13-5 8-13-10 4-8 13Zm2 1q-13-5-8-13 10 4 8 13Z" />
        </g>
      )}
      {(envelope.ornament === "damask" ||
        envelope.ornament === "fleuron" ||
        envelope.ornament === "laurel" ||
        envelope.ornament === "cameo" ||
        envelope.ornament === "ribbon") && (
        <g
          fill="none"
          stroke={envelope.trimHex}
          strokeWidth="1"
          opacity="0.44"
        >
          <rect x="42" y="101" width="126" height="68" rx="2" />
          <rect x="46" y="105" width="118" height="60" rx="1" />
          <circle cx="105" cy="135" r="18" />
          <circle cx="105" cy="135" r="14" strokeDasharray="1 2" />
          <path d="M101 135q4-10 8 0-4 10-8 0Zm-56-31q8-8 16 0-8 8-16 0Zm108 0q8-8 16 0-8 8-16 0Zm-108 67q8-8 16 0-8 8-16 0Zm108 0q8-8 16 0-8 8-16 0Z" />
        </g>
      )}
      <text
        x="105"
        y="126"
        textAnchor="middle"
        direction={direction}
        unicodeBidi="plaintext"
        fill="#35271F"
        fontFamily="var(--font-amiri), var(--font-cormorant), serif"
        fontSize="7"
      >
        {recipientLabel}
      </text>
      {symbolicAddress && (
        <text
          x="105"
          y="135"
          textAnchor="middle"
          direction={direction}
          unicodeBidi="plaintext"
          fill="#795C43"
          fontFamily="var(--font-cormorant), serif"
          fontSize="3.8"
        >
          {symbolicAddress}
        </text>
      )}
      {envelopeNote && (
        <text
          x="105"
          y="144"
          textAnchor="middle"
          direction={direction}
          unicodeBidi="plaintext"
          fill="#783B43"
          fontFamily="var(--font-amiri), serif"
          fontSize="3.8"
        >
          {envelopeNote}
        </text>
      )}
      <text
        x="105"
        y="162"
        textAnchor="middle"
        fill={envelope.trimHex}
        fontFamily="var(--font-cormorant), serif"
        fontSize="3.5"
        letterSpacing="1.2"
      >
        {senderName}
      </text>
      <text
        x="105"
        y="288"
        textAnchor="middle"
        fill="#795C43"
        fontFamily="var(--font-cormorant), serif"
        fontSize="3.2"
      >
        {cutLabel} — {foldLabel}
      </text>
    </svg>
  );
}

export function PaperSheet({
  paperId,
  children,
  className = "",
}: {
  paperId: string;
  children: React.ReactNode;
  className?: string;
}) {
  const paper: PaperOption = getPaperById(paperId);

  return (
    <div
      className={`relative rounded-sm paper-grain transition-colors duration-300 ${className}`}
      style={{
        backgroundColor: paper.bgHex,
        border: `1px solid ${paper.borderHex}`,
        boxShadow:
          "0 12px 36px rgba(53, 39, 31, 0.12), inset 0 0 42px rgba(121, 92, 67, 0.08)",
      }}
    >
      {/* Delicate inner frame */}
      {paper.pattern === "framed" && (
        <div
          className="absolute inset-3 sm:inset-5 pointer-events-none"
          style={{
            border: `1px solid ${paper.accentHex}55`,
            outline: `1px solid ${paper.accentHex}28`,
            outlineOffset: "4px",
          }}
        />
      )}

      {/* Pressed flora watermark */}
      {paper.pattern === "floral" && (
        <>
          <svg
            className="absolute top-3 right-3 w-20 h-20 opacity-20 pointer-events-none"
            viewBox="0 0 100 100"
            fill="none"
            stroke="#783B43"
            strokeWidth="1.2"
          >
            <path d="M85 15 C65 30, 50 50, 35 80" />
            <circle cx="62" cy="36" r="8" />
            <circle cx="48" cy="54" r="6" />
            <path d="M56 26 C64 18, 72 22, 68 30" />
          </svg>
          <svg
            className="absolute bottom-3 left-3 w-20 h-20 opacity-20 pointer-events-none rotate-180"
            viewBox="0 0 100 100"
            fill="none"
            stroke="#783B43"
            strokeWidth="1.2"
          >
            <path d="M85 15 C65 30, 50 50, 35 80" />
            <circle cx="62" cy="36" r="8" />
            <circle cx="48" cy="54" r="6" />
          </svg>
        </>
      )}

      {(paper.pattern === "botanical" ||
        paper.pattern === "rose" ||
        paper.pattern === "victorian" ||
        paper.pattern === "damask" ||
        paper.pattern === "correspondence" ||
        paper.pattern === "blue" ||
        paper.pattern === "linen" ||
        paper.pattern === "cream") && (
        <PaperDecoration pattern={paper.pattern} accent={paper.accentHex} />
      )}

      {/* Vintage postal watermark */}
      {paper.pattern === "postal" && (
        <div className="absolute top-5 left-5 opacity-20 pointer-events-none select-none flex items-center gap-2">
          <div className="w-12 h-12 rounded-full border border-dashed border-[#5B4331] flex items-center justify-center text-[8px] font-serif tracking-widest text-[#5B4331]">
            1895
          </div>
          <span className="text-[10px] tracking-[0.25em] uppercase text-[#5B4331] font-serif">
            CORRESPONDANCE
          </span>
        </div>
      )}

      {/* Aged edges vignette */}
      {paper.pattern === "aged" && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: "inset 0 0 55px rgba(121, 92, 67, 0.24)",
          }}
        />
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}

function EnvelopeOrnament({ envelope }: { envelope: EnvelopeOption }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-50"
      viewBox="0 0 400 240"
      preserveAspectRatio="none"
      fill="none"
      stroke={envelope.trimHex}
      strokeWidth="1.3"
    >
      {envelope.ornament === "cameo" && (
        <>
          <ellipse cx="200" cy="125" rx="37" ry="28" strokeWidth="1.8" />
          <ellipse cx="200" cy="125" rx="31" ry="23" strokeDasharray="2 3" />
          <path d="M186 130c6-22 21-28 30-18-9 7-11 15-13 24m-26-92q23 15 46 0M176 221q24-14 48 0" />
        </>
      )}
      {envelope.ornament === "laurel" && (
        <>
          <path d="M36 204C68 151 77 94 64 43M364 204C332 151 323 94 336 43" strokeWidth="1.8" />
          <path d="M48 179q-26-4-23-20 19 2 23 20Zm11-27q-25-8-18-23 19 5 18 23Zm7-30q-23-12-13-25 18 9 13 25Zm2-32q-19-16-7-27 14 12 7 27Zm272 89q26-4 23-20-19 2-23 20Zm-11-27q25-8 18-23-19 5-18 23Zm-7-30q23-12 13-25-18 9-13 25Zm-2-32q19-16 7-27-14 12-7 27Z" />
          <path d="M185 210q15-18 30 0-15 18-30 0Zm15-8v18" />
        </>
      )}
      {envelope.ornament === "gothic" && (
        <>
          <path d="M22 211V63Q22 18 68 18t46 45v148M354 211V63q0-45-46-45t-46 45v148" strokeWidth="2" />
          <path d="M34 211V66q0-33 34-33t34 33v145m252 0V66q0-33-34-33t-34 33v145M142 211V96q0-58 58-77 58 19 58 77v115M164 211V99q0-38 36-54 36 16 36 54v112" />
          <path d="M195 43h10m-5-7v14M62 46h12m-6-6v12m256-6h12m-6-6v12" />
        </>
      )}
      {envelope.ornament === "damask" && (
        <>
          <path d="M26 33h348v174H26zM34 41h332v158H34z" />
          <path d="M200 42c-15 17-15 31 0 40 15-9 15-23 0-40Zm0 116c-15 17-15 31 0 40 15-9 15-23 0-40ZM42 120c17-15 31-15 40 0-9 15-23 15-40 0Zm276 0c17-15 31-15 40 0-9 15-23 15-40 0Z" />
          <circle cx="200" cy="120" r="16" />
          <path d="M192 120q8-14 16 0-8 14-16 0Zm-145-63q10-14 20 0-10 14-20 0Zm286 0q10-14 20 0-10 14-20 0Zm-286 126q10-14 20 0-10 14-20 0Zm286 0q10-14 20 0-10 14-20 0Z" />
        </>
      )}
      {envelope.ornament === "ribbon" && (
        <>
          <path d="M54 62q40 30 80 0t80 0 80 0 52 0M54 178q40-30 80 0t80 0 80 0 52 0" strokeWidth="2" />
          <path d="M200 95c-19-23-39 2 0 29 39-27 19-52 0-29Zm0 39v14m-11-8 11 11 11-11" />
        </>
      )}
      {envelope.ornament === "fleuron" && (
        <>
          <path d="M36 35h328v170H36zM45 44h310v152H45z" />
          <path d="M200 41c-8 10-8 18 0 25 8-7 8-15 0-25Zm0 133c-8 10-8 18 0 25 8-7 8-15 0-25ZM45 120c10-8 18-8 25 0-7 8-15 8-25 0Zm285 0c10-8 18-8 25 0-7 8-15 8-25 0ZM45 45q20 0 20 20-20 0-20-20Zm290 0q-20 0-20 20 20 0 20-20ZM45 195q20 0 20-20-20 0-20 20Zm290 0q-20 0-20-20 20 0 20 20Z" />
          <circle cx="200" cy="120" r="20" />
          <path d="M188 120q12-20 24 0-12 20-24 0Z" />
        </>
      )}
      {envelope.ornament === "night-sky" && (
        <>
          <circle cx="200" cy="120" r="51" strokeDasharray="1 7" strokeWidth="2" />
          <circle cx="200" cy="120" r="43" />
          <path d="M215 93a27 27 0 1 0 20 44 21 21 0 1 1-20-44Z" />
          <path d="m167 82 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Zm65 50 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6ZM187 161l1 4 4 1-4 1-1 4-1-4-4-1 4-1 1-4Z" />
        </>
      )}
      {envelope.ornament === "herbarium" && (
        <>
          <path d="M53 210C101 175 126 123 138 55m209 155c-48-35-73-87-85-155" strokeWidth="1.8" />
          <path d="M84 181q-30 1-30-20 23 2 30 20Zm24-31q-29-7-21-25 23 8 21 25Zm17-31q-26-13-14-29 19 12 14 29Zm8-31q-20-18-5-30 16 15 5 30Zm183 93q30 1 30-20-23 2-30 20Zm-24-31q29-7 21-25-23 8-21 25Zm-17-31q26-13 14-29-19 12-14 29Zm-8-31q20-18 5-30-16 15-5 30Z" />
          <path d="M184 193q-12-14-24-3 5 17 24 14m8-11q12-14 24-3-5 17-24 14m-4-14q-1-20 12-22 9 15-3 27" />
        </>
      )}
    </svg>
  );
}

function PaperDecoration({
  pattern,
  accent,
}: {
  pattern: PaperOption["pattern"];
  accent: string;
}) {
  return (
    <svg
      className="pointer-events-none absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] opacity-[0.22]"
      viewBox="0 0 100 140"
      preserveAspectRatio="none"
      fill="none"
      stroke={accent}
      strokeWidth="0.7"
      aria-hidden="true"
    >
      {(pattern === "botanical" || pattern === "rose") && (
        <>
          <path d="M6 62Q18 48 28 20M94 78Q82 92 72 120" />
          <path d="M13 50q-8-7-5-14 8 2 8 10m6-14q-7-8-3-14 8 3 5 11m-3 27q-9-3-9-9 8-2 12 5M87 90q8 7 5 14-8-2-8-10m-6 14q7 8 3 14-8-3-5-11m3-27q9 3 9 9-8 2-12-5" />
          <circle cx="24" cy="23" r="5" />
          <circle cx="76" cy="117" r="5" />
        </>
      )}
      {(pattern === "victorian" || pattern === "damask") && (
        <>
          <rect x="4" y="4" width="92" height="132" rx="2" />
          <rect x="7" y="7" width="86" height="126" rx="1" />
          <path d="M8 8q16 0 16 16Q8 24 8 8Zm84 0Q76 8 76 24q16 0 16-16ZM8 132q16 0 16-16-16 0-16 16Zm84 0q-16 0-16-16 16 0 16 16Z" />
          <path d="M45 9q5 7 10 0 5 7 10 0M45 131q5-7 10 0 5-7 10 0" />
          {pattern === "damask" && (
            <path d="M50 47q-15 14 0 28 15-14 0-28Zm-8 15q8-13 16 0-8 13-16 0Z" />
          )}
        </>
      )}
      {pattern === "correspondence" && (
        <>
          <path d="M8 20h84M8 23h84M8 117h84M8 120h84" />
          <circle cx="50" cy="11" r="3" />
          <circle cx="50" cy="129" r="3" />
          <path d="M16 10h20m28 0h20M16 130h20m28 0h20" />
        </>
      )}
      {pattern === "blue" && (
        <>
          <rect x="3" y="3" width="94" height="134" rx="1" />
          <path d="M8 18h84M8 122h84M12 23v94m76-94v94" />
          <circle cx="50" cy="10" r="2" />
          <circle cx="50" cy="130" r="2" />
          <path d="m20 12 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Zm60 94 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" />
        </>
      )}
      {(pattern === "linen" || pattern === "cream") && (
        <>
          <path d="M4 4h92v132H4zM8 8h84v124H8z" />
          {pattern === "linen" && (
            <path d="M17 15h66M17 125h66M12 28v84m76-84v84" strokeDasharray="0.5 2" />
          )}
          {pattern === "cream" && (
            <path d="M42 8q8 8 16 0M42 132q8-8 16 0M8 62q8 8 0 16m84-16q-8 8 0 16" />
          )}
        </>
      )}
    </svg>
  );
}
