"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const MAX_VISIBLE_LINES = 7;
const TYPING_SPEED_MS = 38;
const NEXT_LINE_DELAY_MS = 440;

type ScanLogLine = {
  text: string;
  timestamp: string;
};

function makeTimestamp() {
  try {
    return new Date().toLocaleTimeString("en-GB", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return new Date().toISOString().slice(11, 19);
  }
}

function scrollViewportToBottom(el: HTMLElement) {
  try {
    el.scrollTop = el.scrollHeight;
  } catch {
    /* ignore */
  }
}

type Props = {
  title: string;
  lines: string[];
};

export default function SecurityScanTerminal({ title, lines }: Props) {
  const [lineIndex, setLineIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [completedLines, setCompletedLines] = useState<ScanLogLine[]>([]);
  const [typingLineTime, setTypingLineTime] = useState("--:--:--");
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const lineCount = lines.length;
  const currentLine = useMemo(() => {
    if (lineCount === 0) {
      return "";
    }
    return lines[lineIndex % lineCount] ?? "";
  }, [lineIndex, lines, lineCount]);

  /** setTimeout chain survives iOS timer throttling better than 38ms setInterval. */
  useEffect(() => {
    if (lineCount === 0 || currentLine === undefined) {
      return;
    }

    let cancelled = false;
    let chainTimer: ReturnType<typeof setTimeout> | undefined;
    let completeTimer: ReturnType<typeof setTimeout> | undefined;
    let charIndex = 0;

    const mq =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    const stepMs =
      mq?.matches ? Math.max(TYPING_SPEED_MS * 2, 72) : TYPING_SPEED_MS;

    const finishLine = () => {
      if (cancelled) {
        return;
      }
      setCompletedLines((prev) => {
        const next = [
          ...prev,
          { text: currentLine, timestamp: makeTimestamp() },
        ];
        if (next.length > MAX_VISIBLE_LINES) {
          return next.slice(next.length - MAX_VISIBLE_LINES);
        }
        return next;
      });
      setTypedLength(0);
      setLineIndex((prev) => prev + 1);
    };

    const tick = () => {
      if (cancelled) {
        return;
      }
      charIndex += 1;
      setTypedLength(charIndex);
      if (charIndex >= currentLine.length) {
        completeTimer = setTimeout(finishLine, NEXT_LINE_DELAY_MS);
        return;
      }
      chainTimer = setTimeout(tick, stepMs);
    };

    chainTimer = setTimeout(tick, stepMs);

    return () => {
      cancelled = true;
      if (chainTimer !== undefined) {
        clearTimeout(chainTimer);
      }
      if (completeTimer !== undefined) {
        clearTimeout(completeTimer);
      }
    };
  }, [currentLine, lineCount]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) {
      return;
    }
    const run = () => scrollViewportToBottom(el);
    requestAnimationFrame(() => {
      requestAnimationFrame(run);
    });
  }, [completedLines, typedLength]);

  useEffect(() => {
    const tick = () => setTypingLineTime(makeTimestamp());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (lineCount === 0) {
    return (
      <div className="glass cyan-glow relative w-full min-w-0 max-w-xl overflow-hidden rounded-2xl border-cyan-300/30 p-4 text-sm text-zinc-400">
        {title}
      </div>
    );
  }

  const typedText = currentLine.slice(0, typedLength);
  const progressRatio =
    ((lineIndex % lineCount) + typedLength / Math.max(currentLine.length, 1)) /
    lineCount;
  const progressPercent = Math.min(100, Math.floor(progressRatio * 100));

  return (
    <div className="glass cyan-glow relative w-full min-w-0 max-w-xl overflow-hidden rounded-2xl border-cyan-300/30">
      <div className="flex min-h-[3rem] items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-yellow-300/80" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400/80" />
        <p className="ml-1 min-w-0 flex-1 truncate text-[11px] tracking-[0.14em] text-cyan-300/90 sm:ml-3 sm:text-xs">
          {title}
        </p>
        <p className="shrink-0 text-xs text-cyan-300/90">{progressPercent}%</p>
      </div>

      <div className="h-1 w-full bg-white/5">
        <div
          className="h-full bg-cyan-300/80 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div
        ref={viewportRef}
        className="h-64 max-h-[50vh] overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-4 font-mono text-[13px] leading-relaxed text-zinc-200 touch-pan-y sm:max-h-none sm:px-4 sm:text-sm"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {completedLines.map((line, index) => (
          <p
            key={`${line.timestamp}-${line.text}-${index}`}
            className="whitespace-pre-wrap [overflow-wrap:anywhere]"
          >
            <span className="mr-2 text-zinc-500">[{line.timestamp}]</span>
            <span className="mr-2 text-cyan-300">$</span>
            {line.text}
          </p>
        ))}

        <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">
          <span className="mr-2 text-zinc-500">[{typingLineTime}]</span>
          <span className="mr-2 text-cyan-300">$</span>
          {typedText}
          <span className="terminal-caret" aria-hidden>
            |
          </span>
        </p>
      </div>
    </div>
  );
}
