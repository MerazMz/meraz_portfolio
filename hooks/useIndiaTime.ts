import { useEffect, useState } from "react";

const formatter =
  typeof Intl !== "undefined"
    ? new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      })
    : null;

/** Current time in Jalandhar (IST), refreshed every 30 seconds. Empty until mounted to avoid hydration mismatch. */
export function useIndiaTime(): string {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(formatter ? formatter.format(new Date()) : "");
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

/** IST has no daylight saving, so a fixed offset is exact. */
export const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
