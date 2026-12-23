"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";
import { Snowflake } from "lucide-react";
import { isChristmasSeason } from "@/lib/christmas";

function subscribeToCalendar(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>;

  const refresh = () => {
    clearTimeout(timer);
    onChange();
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    timer = setTimeout(refresh, midnight.getTime() - now.getTime());
  };

  refresh();
  // Refresh suspended tabs too, including after a device's clock changes.
  window.addEventListener("focus", refresh);
  document.addEventListener("visibilitychange", refresh);

  return () => {
    clearTimeout(timer);
    window.removeEventListener("focus", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

const getServerSnapshot = () => false;

export default function ChristmasTheme() {
  const active = useSyncExternalStore(subscribeToCalendar, isChristmasSeason, getServerSnapshot);
  const [snowPaused, setSnowPaused] = useState(false);
  if (!active) return null;

  return (
    <>
      <div className="christmas-decorations" aria-hidden="true">
        <div className="christmas-snow" data-paused={snowPaused}>
          {Array.from({ length: 28 }, (_, index) => (
            <span
              className="christmas-flake"
              key={index}
              style={{
                "--flake-left": `${(index * 37 + 11) % 100}%`,
                "--flake-size": `${2 + (index % 3)}px`,
                "--flake-duration": `${15 + (index % 7) * 2}s`,
                "--flake-delay": `${-index * 1.7}s`,
                "--flake-drift": `${index % 2 === 0 ? 36 : -36}px`,
              } as CSSProperties}
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        className="christmas-snow-toggle"
        onClick={() => setSnowPaused((paused) => !paused)}
        aria-label={snowPaused ? "Resume Christmas snowfall" : "Pause Christmas snowfall"}
        aria-pressed={!snowPaused}
        title={snowPaused ? "Resume snowfall" : "Pause snowfall"}
      >
        <Snowflake size={14} aria-hidden="true" />
        <span>Snow {snowPaused ? "off" : "on"}</span>
      </button>
    </>
  );
}
