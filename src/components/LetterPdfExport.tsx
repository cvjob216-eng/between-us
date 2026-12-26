"use client";

import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Download } from "lucide-react";
import { StampSvg, WaxSealSvg } from "@/components/StationeryArt";
import { getEnvelopeById, getPaperById } from "@/lib/catalog";
import type { AppLanguage, TranslationDict } from "@/lib/i18n";
import { formatDateTime } from "@/lib/i18n";

interface PrintableLetter {
  senderName: string;
  receiverName: string;
  paperDesign: string;
  envelopeDesign: string;
  stampDesign: string;
  waxSealDesign: string;
  recipientLabel: string;
  symbolicAddress: string;
  envelopeNote: string;
  fontSize: number;
  inkColor: string;
  language: AppLanguage;
  direction: "rtl" | "ltr";
  specialOccasionLabel: string;
  sentAt: string;
  deliveredAt: string | null;
  deliveryAt: string;
  content: string | null;
  handwritingImage: string | null;
}

export function LetterPdfExport({
  letter,
  lang,
  t,
  fontFamily,
}: {
  letter: PrintableLetter;
  lang: AppLanguage;
  t: TranslationDict;
  fontFamily: string;
}) {
  useEffect(() => {
    const root = document.createElement("div");
    root.className = "real-letter-print-root";
    document.body.appendChild(root);
    const reactRoot = createRoot(root);
    reactRoot.render(
      <PrintableLetterPages
        letter={letter}
        lang={lang}
        t={t}
        fontFamily={fontFamily}
      />
    );
    return () => {
      reactRoot.unmount();
      root.remove();
    };
  }, [letter, lang, t, fontFamily]);

  const downloadPdf = async () => {
    await document.fonts.ready;
    window.print();
  };

  return (
    <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-3">
      <button
        type="button"
        onClick={downloadPdf}
        className="inline-flex items-center gap-2 rounded-full border border-[#783B43] bg-[#783B43] px-4 py-2 text-sm font-semibold text-[#F3E8D2] transition-colors hover:bg-[#652F37]"
      >
        <Download className="h-4 w-4" />
        <span>{t.opening.downloadRealLetter}</span>
      </button>
      <p className="text-xs text-[#795C43]">{t.opening.pdfPrintHint}</p>
    </div>
  );
}

function PrintableLetterPages({
  letter,
  lang,
  t,
  fontFamily,
}: {
  letter: PrintableLetter;
  lang: AppLanguage;
  t: TranslationDict;
  fontFamily: string;
}) {
  const paper = getPaperById(letter.paperDesign);
  const envelope = getEnvelopeById(letter.envelopeDesign);

  return (
    <div className="real-letter-print">
      <section
        className="pdf-envelope-page"
        aria-label={t.opening.envelopeDieline}
      >
        <svg
          className="pdf-envelope-art"
          viewBox="0 0 210 297"
          role="img"
          aria-label={t.opening.envelopeDieline}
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
            opacity="0.92"
          />
          <path
            d="M25 187 105 130 185 187 105 274Z"
            fill={envelope.innerHex}
            opacity="0.68"
          />
          <path
            d="M25 82H185M25 187H185M25 82V187M185 82V187"
            fill="none"
            stroke={envelope.trimHex}
            strokeWidth="0.5"
            strokeDasharray="2 1.5"
          />
          <rect
            x="38"
            y="101"
            width="134"
            height="69"
            rx="2"
            fill="none"
            stroke={envelope.trimHex}
            strokeOpacity="0.28"
            strokeWidth="0.5"
          />
          <text
            x="105"
            y="126"
            textAnchor="middle"
            direction={letter.direction}
            unicodeBidi="plaintext"
            fill="#35271F"
            fontFamily="var(--font-amiri), var(--font-cormorant), serif"
            fontSize="7"
          >
            {letter.recipientLabel || letter.receiverName}
          </text>
          {letter.symbolicAddress && (
            <text
              x="105"
              y="135"
              textAnchor="middle"
              direction={letter.direction}
              unicodeBidi="plaintext"
              fill="#795C43"
              fontFamily="var(--font-cormorant), serif"
              fontSize="3.8"
            >
              {letter.symbolicAddress}
            </text>
          )}
          {letter.envelopeNote && (
            <text
              x="105"
              y="144"
              textAnchor="middle"
              direction={letter.direction}
              unicodeBidi="plaintext"
              fill="#783B43"
              fontFamily="var(--font-amiri), serif"
              fontSize="3.8"
            >
              {letter.envelopeNote}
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
            {letter.senderName}
          </text>
          <text
            x="105"
            y="288"
            textAnchor="middle"
            fill="#795C43"
            fontFamily="var(--font-cormorant), serif"
            fontSize="3.2"
          >
            {t.opening.pdfCutLine} — {t.opening.pdfFoldLine}
          </text>
        </svg>
        <div
          className="pdf-dieline-stamp"
          style={{
            left: letter.direction === "rtl" ? "27mm" : "157mm",
          }}
        >
          <StampSvg stampId={letter.stampDesign} width={40} />
        </div>
        <div
          className="pdf-dieline-cancel"
          style={{
            left: letter.direction === "rtl" ? "42mm" : "174mm",
          }}
          aria-hidden="true"
        >
          <span />
          <span />
          <span />
        </div>
        <div className="pdf-dieline-seal" aria-hidden="true">
          <WaxSealSvg sealId={letter.waxSealDesign} size={52} />
        </div>
      </section>

      <article
        className={`pdf-letter-sheet pdf-paper-${paper.pattern}`}
        style={{
          backgroundColor: paper.bgHex,
          borderColor: paper.borderHex,
        }}
      >
        <header className="pdf-letter-meta">
          <div
            className="pdf-letter-parties"
            dir={lang === "ar" ? "rtl" : "ltr"}
          >
            <p>
              {t.mailbox.fromSender}: <strong>{letter.senderName}</strong>
            </p>
            <p>
              {t.mailbox.toReceiver}: <strong>{letter.receiverName}</strong>
            </p>
            {letter.specialOccasionLabel && (
              <p className="pdf-letter-occasion">
                ✦ {letter.specialOccasionLabel}
              </p>
            )}
          </div>
          <div
            className="pdf-letter-dates"
            dir={lang === "ar" ? "rtl" : "ltr"}
          >
            <p>
              {t.opening.writtenOn}: {formatDateTime(letter.sentAt, lang)}
            </p>
            <p>
              {t.opening.arrivedOn}:{" "}
              {formatDateTime(letter.deliveredAt || letter.deliveryAt, lang)}
            </p>
          </div>
        </header>

        {letter.content && (
          <div
            className="pdf-letter-content"
            dir={letter.direction}
            lang={letter.language}
            style={{
              color: letter.inkColor,
              fontFamily,
              fontSize: `${letter.fontSize}px`,
            }}
          >
            {letter.content}
          </div>
        )}

        {letter.handwritingImage && (
          <figure className="pdf-handwriting-attachment">
            <figcaption>{t.opening.handwrittenAttachment}</figcaption>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={letter.handwritingImage}
              alt={t.opening.handwrittenAttachment}
            />
          </figure>
        )}
      </article>
    </div>
  );
}
