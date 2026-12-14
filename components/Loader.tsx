"use client";

import { useEffect, useState } from "react";

/** Intro loader: shown on the first page of a visit only. */
export default function Loader() {
  const [state, setState] = useState<"show" | "done" | "gone">("show");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("loaderSeen") === "1";
    } catch {}
    if (seen) {
      setState("gone");
      return;
    }
    try {
      sessionStorage.setItem("loaderSeen", "1");
    } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t2: ReturnType<typeof setTimeout>;
    const t1 = setTimeout(
      () => {
        setState("done");
        t2 = setTimeout(() => setState("gone"), 900);
      },
      reduced ? 0 : 1300,
    );
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (state === "gone") return null;
  return (
    <div className={state === "done" ? "loader done" : "loader"} aria-hidden="true">
      <div className="loader__logo">
        WRAPSTREET<span>WRAPSTREET</span>
      </div>
      <div className="loader__bar">
        <i />
      </div>
    </div>
  );
}
