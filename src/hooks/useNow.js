import { useEffect, useState } from "react";
import dayjs from "dayjs";

export const useNow = () => {
  const [now, setNow] = useState(() => dayjs());

  useEffect(() => {
    const timer = setInterval(() => setNow(dayjs()), 5000);
    return () => clearInterval(timer);
  }, []);

  return now;
};
