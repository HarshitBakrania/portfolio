import { useLayoutEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const MAX_WIDTH = 900;

const Message = ({ children }) => (
  <p className="p-6 text-center text-sm text-gray-500">{children}</p>
);

const PdfPages = ({ file }) => {
  const containerRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [pageCount, setPageCount] = useState(0);

  useLayoutEffect(() => {
    const el = containerRef.current;
    let timer;
    const measure = () => {
      // Zero while the window is hidden; keep the last size then.
      if (el.clientWidth) setWidth(Math.min(el.clientWidth, MAX_WIDTH));
    };
    measure();
    // Redraw once a resize settles rather than on every frame of it.
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(measure, 100);
    });
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef}>
      <Document
        file={file}
        className="flex flex-col items-center gap-3"
        loading={<Message>Loading…</Message>}
        error={<Message>The resume couldn't be loaded.</Message>}
        onLoadSuccess={({ numPages }) => setPageCount(numPages)}
      >
        {width > 0 &&
          Array.from({ length: pageCount }, (_, i) => (
            <Page
              key={i}
              pageNumber={i + 1}
              width={width}
              loading={<Message>Loading…</Message>}
              className="shadow-md"
            />
          ))}
      </Document>
    </div>
  );
};

export default PdfPages;
