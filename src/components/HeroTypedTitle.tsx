"use client";

import { useEffect, useState } from "react";

interface HeroTypedTitleProps {
  text: string;
}

export function HeroTypedTitle({ text }: HeroTypedTitleProps) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setCount(text.length);
      setDone(true);
      return;
    }

    let cancelled = false;
    let index = 0;
    let timer: ReturnType<typeof setInterval> | undefined;

    const startTimer = setTimeout(() => {
      if (cancelled) return;
      timer = setInterval(() => {
        if (cancelled) {
          if (timer) clearInterval(timer);
          return;
        }
        index += 1;
        setCount(index);
        if (index >= text.length) {
          if (timer) clearInterval(timer);
          setDone(true);
        }
      }, 46);
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      if (timer) clearInterval(timer);
    };
  }, [text]);

  return (
    <h1 className="hero__title hero__title--upper hero-typed">
      <span className="sr-only">{text}</span>
      <span className="hero-typed__ghost" aria-hidden="true">
        {text}
      </span>
      <span className="hero-typed__live" aria-hidden="true">
        {text.slice(0, count)}
        <span
          className={done ? "hero-typed__caret is-done" : "hero-typed__caret"}
        />
      </span>
    </h1>
  );
}
