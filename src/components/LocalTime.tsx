"use client";

import { useManilaClock } from "@/lib/useManilaClock";

/** "Manila · 9:20 PM local time", live. Falls back to the time zone before the clock starts. */
export default function LocalTime() {
  const clock = useManilaClock();
  return (
    <span>
      Manila, UTC+8
      {clock && (
        <>
          {" · "}
          <time suppressHydrationWarning>{clock}</time> local time
        </>
      )}
    </span>
  );
}
