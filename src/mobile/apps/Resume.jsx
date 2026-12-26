import { lazy, Suspense } from "react";
import { Download } from "lucide-react";
import { Screen } from "../Screen";

const RESUME = "/files/Harshit-Bakrania-resume.pdf";

// The PDF renderer is heavy, so it only loads when the resume is opened.
const PdfPages = lazy(() => import("@components/PdfPages"));

export const ResumeScreen = () => (
  <Screen
    title="Resume"
    isTitleInline
    action={
      <a
        href={RESUME}
        download
        aria-label="Download resume"
        className="flex size-11 items-center justify-center active:opacity-40"
      >
        <Download size={22} />
      </a>
    }
  >
    <div className="-mx-2 pt-2 md:mx-0">
      <Suspense fallback={<p className="p-4 text-center">Loading…</p>}>
        <PdfPages file={RESUME} />
      </Suspense>
    </div>
  </Screen>
);
