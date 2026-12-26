import { ChevronLeft, ChevronRight } from "lucide-react";

export const HistoryButtons = ({ history }) => (
  <div className="flex text-gray-600">
    <button
      type="button"
      aria-label="Back"
      className="icon"
      disabled={!history.canGoBack}
      onClick={history.back}
    >
      <ChevronLeft size={20} />
    </button>
    <button
      type="button"
      aria-label="Forward"
      className="icon"
      disabled={!history.canGoForward}
      onClick={history.forward}
    >
      <ChevronRight size={20} />
    </button>
  </div>
);
