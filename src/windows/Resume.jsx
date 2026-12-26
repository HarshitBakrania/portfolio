import { lazy, Suspense } from "react";
import { WindowHeader } from "@components/WindowHeader";
import { WindowWrapper } from "@hoc/WindowWrapper";
import { Download } from "lucide-react";

const RESUME = "/files/Harshit-Bakrania-resume.pdf";

const PdfPages = lazy(() => import("@components/PdfPages"));

const Resume = () => (
  <>
    <WindowHeader target="resume" title="Resume">
      <a href={RESUME} download title="Download Resume" aria-label="Download resume">
        <Download className="icon" />
      </a>
    </WindowHeader>

    <div className="min-h-0 flex-1 overflow-y-auto bg-gray-200">
      <Suspense fallback={null}>
        <PdfPages file={RESUME} />
      </Suspense>
    </div>
  </>
);

export const ResumeWindow = WindowWrapper(Resume, "resume", { x: 0.85, y: 0.2 });
