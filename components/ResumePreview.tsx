"use client";
import Image from "next/image";
import { track } from "@/lib/analytics";

// A small preview of the résumé that opens a full view, with the PDF download inside it.
// Page images are rendered from the PDF; re-export public/images/resume/resume-page-N.jpg whenever the PDF changes.
const PDF = "/Angel_Phommachan_Resume.pdf";
const PAGES = [1, 2];
const DIALOG_ID = "resume-dialog";

function openResume(from: string) {
  const d = document.getElementById(DIALOG_ID) as HTMLDialogElement | null;
  if (d && !d.open) { d.showModal(); track(`cta_resume_open_${from}`); }
}

// The button in the About intro. Opens the same full view as the preview card.
export function ResumeButton({ className }: { className?: string }) {
  return <button type="button" className={className} onClick={() => openResume("hero")}>View my résumé</button>;
}

export function ResumePreview() {
  const close = () => (document.getElementById(DIALOG_ID) as HTMLDialogElement | null)?.close();
  const download = <a href={PDF} download onClick={() => track("resume_download")} className="rounded-full bg-ink text-cream px-5 py-2.5 text-[15px] font-semibold hover:bg-accent-deep transition-colors whitespace-nowrap">Download PDF</a>;
  return (
    <>
      <div className="flex flex-col sm:flex-row gap-6 sm:items-center">
        <button type="button" onClick={() => openResume("card")} aria-label="Open my résumé"
          className="group block w-[180px] shrink-0 rounded-lg overflow-hidden border border-line bg-white shadow-[0_1px_2px_rgba(28,19,16,0.06),0_8px_24px_rgba(28,19,16,0.08)] hover:shadow-[0_2px_4px_rgba(28,19,16,0.08),0_12px_32px_rgba(28,19,16,0.14)] transition-shadow">
          <Image src="/images/resume/resume-page-1.jpg" alt="Page 1 of Angel Phommachan's résumé" width={1600} height={2071} sizes="180px" className="block w-full h-auto group-hover:scale-[1.02] transition-transform" />
        </button>
        <div className="flex flex-col gap-3 max-w-[420px]">
          <p className="text-[17px] leading-relaxed">Two pages: experience, education, skills, and tools. Open it here, or download the PDF.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => openResume("card")} className="rounded-full border-2 border-ink px-5 py-2.5 text-[15px] font-semibold hover:bg-ink hover:text-cream transition-colors whitespace-nowrap">Open résumé</button>
            {download}
          </div>
        </div>
      </div>

      <dialog id={DIALOG_ID} aria-label="Angel Phommachan's résumé" onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        className="m-auto w-[min(860px,calc(100%-24px))] max-h-[calc(100dvh-24px)] rounded-2xl p-0 bg-cream text-ink backdrop:bg-ink/60">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 md:px-6 py-3 bg-cream border-b border-line">
          <h2 className="text-[17px] font-semibold">My résumé</h2>
          <div className="flex items-center gap-2">
            {download}
            <button type="button" onClick={close} className="rounded-full border-2 border-ink px-4 py-2 text-[15px] font-semibold hover:bg-ink hover:text-cream transition-colors">Close</button>
          </div>
        </div>
        <div className="flex flex-col gap-4 p-3 md:p-6">
          {PAGES.map((n) => (
            <Image key={n} src={`/images/resume/resume-page-${n}.jpg`} alt={`Page ${n} of Angel Phommachan's résumé`} width={1600} height={2071} sizes="(min-width: 900px) 812px, 100vw" className="block w-full h-auto rounded-lg border border-line bg-white" />
          ))}
        </div>
      </dialog>
    </>
  );
}
