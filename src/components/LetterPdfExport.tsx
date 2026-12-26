"use client";

import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Download } from "lucide-react";
import {
  EnvelopeDieline,
  PaperSheet,
  StampSvg,
  WaxSealSvg,
} from "@/components/StationeryArt";
import { getPaperById } from "@/lib/catalog";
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

  return (
    <div className="real-letter-print">
      <section
        className="pdf-envelope-page"
        aria-label={t.opening.envelopeDieline}
      >
        <EnvelopeDieline
          envelopeId={letter.envelopeDesign}
          recipientLabel={letter.recipientLabel || letter.receiverName}
          senderName={letter.senderName}
          symbolicAddress={letter.symbolicAddress}
          envelopeNote={letter.envelopeNote}
          direction={letter.direction}
          cutLabel={t.opening.pdfCutLine}
          foldLabel={t.opening.pdfFoldLine}
        />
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

      <PaperSheet
        paperId={letter.paperDesign}
        className={`pdf-letter-sheet pdf-paper-${paper.pattern}`}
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
      </PaperSheet>
    </div>
  );
}
