"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const KEY_SOUNDS_DOWN: Record<string, [number, number]> = {
  A: [31542, 85],
  B: [40621, 107],
  C: [39632, 95],
  D: [32492, 85],
  E: [23317, 83],
  F: [32973, 87],
  G: [33453, 94],
  H: [33986, 93],
  I: [25795, 91],
  J: [34425, 88],
  K: [34932, 90],
  L: [35410, 95],
  M: [41610, 93],
  N: [41103, 90],
  O: [26309, 84],
  P: [26804, 83],
  Q: [22245, 95],
  R: [23817, 92],
  S: [32031, 88],
  T: [24297, 92],
  U: [25313, 95],
  V: [40136, 94],
  W: [22790, 89],
  X: [39148, 76],
  Y: [24811, 93],
  Z: [38694, 80],
  " ": [51541, 144],
  "-": [42594, 90],
  "@": [23317, 83],
  "/": [42594, 90],
  ".": [42594, 90],
  ":": [42594, 90],
  "0": [26309, 84],
  "1": [25313, 95],
  "2": [23317, 83],
  "3": [23817, 92],
  "4": [24297, 92],
  "5": [24811, 93],
  "6": [25313, 95],
  "7": [25795, 91],
  "8": [26309, 84],
  "9": [26804, 83],
  Enter: [19065, 110],
};

const KEY_SOUNDS_UP: Record<string, [number, number]> = {
  A: [31632, 80],
  B: [40736, 95],
  C: [39732, 85],
  D: [32577, 80],
  E: [23402, 80],
  F: [33063, 80],
  G: [33553, 85],
  H: [34081, 85],
  I: [25890, 85],
  J: [34515, 85],
  K: [35027, 85],
  L: [35510, 85],
  M: [41710, 85],
  N: [41198, 85],
  O: [26394, 80],
  P: [26889, 80],
  Q: [22345, 85],
  R: [23912, 85],
  S: [32121, 80],
  T: [24392, 85],
  U: [25413, 85],
  V: [40236, 85],
  W: [22880, 85],
  X: [39228, 70],
  Y: [24911, 85],
  Z: [38779, 75],
  " ": [51691, 130],
  "-": [42689, 85],
  "@": [23402, 80],
  "/": [42689, 85],
  ".": [42689, 85],
  ":": [42689, 85],
  "0": [26394, 80],
  "1": [25413, 85],
  "2": [23402, 80],
  "3": [23912, 85],
  "4": [24392, 85],
  "5": [24911, 85],
  "6": [25413, 85],
  "7": [25890, 85],
  "8": [26394, 80],
  "9": [26889, 80],
  Enter: [19180, 100],
};

function useAudio(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  const bufferRef = useRef<AudioBuffer | null>(null);
  const readyRef = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    const init = async () => {
      try {
        ctxRef.current = new AudioContext();
        const res = await fetch("/sounds/sound.ogg");
        if (!res.ok) return;
        bufferRef.current = await ctxRef.current.decodeAudioData(
          await res.arrayBuffer(),
        );
        readyRef.current = true;
      } catch {}
    };
    init();
    return () => {
      ctxRef.current?.close();
    };
  }, [enabled]);

  const playSound = (sound: [number, number] | undefined) => {
    if (!readyRef.current || !ctxRef.current || !bufferRef.current || !sound)
      return;
    if (ctxRef.current.state === "suspended") ctxRef.current.resume();
    const src = ctxRef.current.createBufferSource();
    src.buffer = bufferRef.current;
    src.connect(ctxRef.current.destination);
    src.start(0, sound[0] / 1000, sound[1] / 1000);
  };

  const down = (key: string) =>
    playSound(KEY_SOUNDS_DOWN[key.toUpperCase()] || KEY_SOUNDS_DOWN[key]);
  const up = (key: string) =>
    playSound(KEY_SOUNDS_UP[key.toUpperCase()] || KEY_SOUNDS_UP[key]);

  return { down, up };
}

function useInView(ref: React.RefObject<HTMLElement | null>, once = true) {
  const [inView, setInView] = useState(false);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || (once && triggered.current)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          setInView(true);
          if (once) {
            triggered.current = true;
            observer.disconnect();
          }
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, once]);

  return inView;
}

type TokenType =
  | "command"
  | "flag"
  | "string"
  | "number"
  | "operator"
  | "path"
  | "variable"
  | "comment"
  | "default";

interface Token {
  type: TokenType;
  value: string;
}

function tokenizeBash(text: string): Token[] {
  const tokens: Token[] = [];
  const words = text.split(/(\s+)/);

  let isFirstWord = true;

  for (const word of words) {
    if (/^\s+$/.test(word)) {
      tokens.push({ type: "default", value: word });
      continue;
    }

    if (word.startsWith("#")) {
      tokens.push({ type: "comment", value: word });
      continue;
    }

    if (word.startsWith("$")) {
      tokens.push({ type: "variable", value: word });
      isFirstWord = false;
      continue;
    }

    if (word.startsWith("--") || word.startsWith("-")) {
      tokens.push({ type: "flag", value: word });
      isFirstWord = false;
      continue;
    }

    if (/^["'].*["']$/.test(word)) {
      tokens.push({ type: "string", value: word });
      isFirstWord = false;
      continue;
    }

    if (/^\d+$/.test(word)) {
      tokens.push({ type: "number", value: word });
      isFirstWord = false;
      continue;
    }

    if (/^[|>&<]+$/.test(word)) {
      tokens.push({ type: "operator", value: word });
      isFirstWord = true;
      continue;
    }

    if (word.includes("/") || word.startsWith(".") || word.startsWith("~")) {
      tokens.push({ type: "path", value: word });
      isFirstWord = false;
      continue;
    }

    if (isFirstWord) {
      tokens.push({ type: "command", value: word });
      isFirstWord = false;
      continue;
    }

    tokens.push({ type: "default", value: word });
  }

  return tokens;
}

const tokenColors: Record<TokenType, string> = {
  command: "text-emerald-600 font-semibold",
  flag: "text-sky-600 font-medium",
  string: "text-amber-600",
  number: "text-purple-600",
  operator: "text-red-600",
  path: "text-cyan-600",
  variable: "text-pink-600",
  comment: "text-zinc-400",
  default: "text-zinc-800",
};

function SyntaxHighlightedText({ text }: { text: string }) {
  const tokens = tokenizeBash(text);

  return (
    <>
      {tokens.map((token, i) => (
        <span key={i} className={tokenColors[token.type]}>
          {token.value}
        </span>
      ))}
    </>
  );
}

function FormattedOutputLine({ text }: { text: string }) {
  // If it's a TUI border line
  if (text.startsWith("+--") || text.startsWith("|  +-")) {
    return <div className="text-zinc-200 select-none font-light py-0.5">{text}</div>;
  }

  // Parse lines starting with | and ending with |
  if (text.startsWith("|") && text.endsWith("|")) {
    const content = text.slice(1, -1);
    
    // Highlight specific keyphrases inside the TUI card:
    let highlighted: React.ReactNode = content;

    if (content.includes("StackAudit Terminal Dashboard")) {
      highlighted = (
        <span className="text-zinc-800 font-bold tracking-tight">
          {content}
        </span>
      );
    } else if (content.includes("STATUS: FAIL")) {
      highlighted = (
        <div className="flex items-center justify-between w-full px-2">
          <span className="text-zinc-700 font-medium">STATUS:</span>
          <span className="px-2 py-0.5 rounded bg-rose-50 border border-rose-100 text-rose-600 font-extrabold text-[10px] uppercase select-none animate-pulse">
            FAIL (Score 48/100)
          </span>
          <span className="text-zinc-500 text-[10px]">TYPE: LOCAL DEVSWEEP</span>
        </div>
      );
      return (
        <div className="flex items-center text-zinc-700">
          <span className="text-zinc-200 font-light">|</span>
          {highlighted}
          <span className="ml-auto text-zinc-200 font-light">|</span>
        </div>
      );
    } else if (content.includes("STATUS: PASS")) {
      highlighted = (
        <div className="flex items-center justify-between w-full px-2">
          <span className="text-zinc-700 font-medium">STATUS:</span>
          <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-100 text-emerald-600 font-extrabold text-[10px] uppercase select-none">
            PASS (Score 100/100)
          </span>
          <span className="text-zinc-500 text-[10px]">TYPE: LOCAL DEVSWEEP</span>
        </div>
      );
      return (
        <div className="flex items-center text-zinc-700">
          <span className="text-zinc-200 font-light">|</span>
          {highlighted}
          <span className="ml-auto text-zinc-200 font-light">|</span>
        </div>
      );
    } else if (content.includes("[x] SECRETS LEAK AUDIT")) {
      highlighted = (
        <span>
          <span className="text-rose-600 font-extrabold mr-1">[x]</span>
          <span className="text-zinc-800 font-semibold">SECRETS LEAK AUDIT:</span>
          <span className="text-rose-600 font-medium ml-1.5">2 Violations</span>
        </span>
      );
    } else if (content.includes("[!] DOCKER CONTAINERS")) {
      highlighted = (
        <span>
          <span className="text-amber-600 font-extrabold mr-1">[!]</span>
          <span className="text-zinc-800 font-semibold">DOCKER CONTAINERS:</span>
          <span className="text-zinc-700 ml-1.5">3 Active</span>
          <span className="px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-700 text-[9px] font-bold uppercase ml-2 select-none">
            Warning
          </span>
        </span>
      );
    } else if (content.includes("[o] DOCKER CONTAINERS: 3 Active")) {
      highlighted = (
        <span>
          <span className="text-emerald-600 font-extrabold mr-1">[o]</span>
          <span className="text-zinc-800 font-semibold">DOCKER CONTAINERS:</span>
          <span className="text-zinc-700 ml-1.5">3 Active</span>
          <span className="px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-bold uppercase ml-2 select-none">
            Secure
          </span>
        </span>
      );
    } else if (content.includes("[o] SECRETS LEAK AUDIT: Clean")) {
      highlighted = (
        <span>
          <span className="text-emerald-600 font-extrabold mr-1">[o]</span>
          <span className="text-zinc-800 font-semibold">SECRETS LEAK AUDIT:</span>
          <span className="text-emerald-600 font-medium ml-1.5">Clean (0 exposed credentials)</span>
        </span>
      );
    } else if (content.includes("[o] PORTS & SOCKETS")) {
      highlighted = (
        <span>
          <span className="text-emerald-600 font-extrabold mr-1">[o]</span>
          <span className="text-zinc-800 font-semibold">PORTS & SOCKETS:</span>
          <span className="text-zinc-500 ml-1.5">0 Vulnerable</span>
        </span>
      );
    } else if (content.includes("Press 'F' to automatically fix")) {
      highlighted = (
        <span className="text-blue-600 font-medium animate-pulse">
          Press <kbd className="bg-blue-50 border border-blue-200 px-1 rounded text-blue-700 text-[10px] font-mono">F</kbd> to automatically fix all configuration
        </span>
      );
    } else if (content.includes("Diagnostics complete.")) {
      highlighted = (
        <span className="text-zinc-500">
          Diagnostics complete. Press <kbd className="bg-zinc-100 border border-zinc-200 px-1 rounded text-zinc-600 text-[10px] font-mono">q</kbd> or <kbd className="bg-zinc-100 border border-zinc-200 px-1 rounded text-zinc-600 text-[10px] font-mono">Ctrl+C</kbd> to exit.
        </span>
      );
    } else if (content.includes("configs/deploy.yaml")) {
      highlighted = (
        <span className="pl-6 text-zinc-500 flex items-center gap-1.5">
          <span>configs/deploy.yaml</span>
          <span className="text-zinc-300">{"->"}</span>
          <span className="text-rose-600 font-mono text-[11px] font-semibold bg-rose-50 px-1 rounded">AWS_SECRET_ACCESS_KEY</span>
        </span>
      );
    } else if (content.includes("docker-compose.yml")) {
      highlighted = (
        <span className="pl-6 text-zinc-500 flex items-center gap-1.5">
          <span>docker-compose.yml</span>
          <span className="text-zinc-300">{"->"}</span>
          <span className="text-rose-600 font-mono text-[11px] font-semibold bg-rose-50 px-1 rounded">POSTGRES_PASSWORD</span>
        </span>
      );
    } else if (content.includes("postgres-db (Exposed publicly")) {
      highlighted = (
        <span className="pl-6 text-zinc-500 flex items-center gap-1.5">
          <span>postgres-db</span>
          <span className="text-zinc-400 font-light">(Exposed publicly on port 5432)</span>
        </span>
      );
    } else if (content.includes("redis-cache (No authentication")) {
      highlighted = (
        <span className="pl-6 text-zinc-500 flex items-center gap-1.5">
          <span>redis-cache</span>
          <span className="text-zinc-400 font-light">(No authentication password set)</span>
        </span>
      );
    }

    return (
      <div className="flex items-center text-zinc-700 py-0.5">
        <span className="text-zinc-200 font-light mr-4 select-none">|</span>
        {highlighted}
        <span className="ml-auto text-zinc-200 font-light select-none">|</span>
      </div>
    );
  }

  // Parse lines that start with tags like [info], [success]
  if (text.startsWith("[info]")) {
    return (
      <div className="text-zinc-600 py-0.5 flex items-center gap-1.5">
        <span className="px-1.5 py-0.5 rounded bg-sky-50 border border-sky-100 text-sky-600 font-bold text-[9px] uppercase tracking-wide select-none">
          INFO
        </span>
        <span className="font-medium text-zinc-700">{text.slice(6).trim()}</span>
      </div>
    );
  }

  if (text.startsWith("[success]")) {
    return (
      <div className="text-zinc-600 py-0.5 flex items-center gap-1.5">
        <span className="px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-100 text-emerald-600 font-bold text-[9px] uppercase tracking-wide select-none animate-pulse">
          SUCCESS
        </span>
        <span className="font-medium text-emerald-600">{text.slice(9).trim()}</span>
      </div>
    );
  }

  return <div className="text-zinc-700 py-0.5">{text}</div>;
}

export function TypingAnimation({
  children,
  delay = 0,
  duration = 30,
  className,
}: {
  children: string;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const [visible, setVisible] = React.useState(false);
  const [displayedText, setDisplayedText] = React.useState("");

  React.useEffect(() => {
    const startTimer = setTimeout(() => {
      setVisible(true);
    }, delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  React.useEffect(() => {
    if (!visible) return;
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < children.length) {
        setDisplayedText(children.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, duration);
    return () => clearInterval(interval);
  }, [visible, children, duration]);

  if (!visible) return null;

  return (
    <span className={cn("block whitespace-pre-wrap", className)}>
      {displayedText}
      {displayedText.length < children.length && (
        <span className="inline-block w-1.5 h-3.5 bg-zinc-800 ml-0.5 animate-pulse" />
      )}
    </span>
  );
}

export function AnimatedSpan({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!visible) return null;

  return (
    <span className={cn("block whitespace-pre-wrap", className)}>
      {children}
    </span>
  );
}

interface TerminalLine {
  type: "command" | "output";
  content: string;
}

export interface TerminalProps {
  children?: React.ReactNode;
  commands?: string[];
  outputs?: Record<number, string[]>;
  username?: string;
  className?: string;
  typingSpeed?: number;
  delayBetweenCommands?: number;
  initialDelay?: number;
  enableSound?: boolean;
}

function AnimatedTerminal({
  commands = ["npx shadcn@latest init"],
  outputs = {},
  username = "Manus-Macbook",
  className,
  typingSpeed = 50,
  delayBetweenCommands = 800,
  initialDelay = 500,
  enableSound = true,
}: Omit<TerminalProps, "children">) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const inView = useInView(containerRef);
  const { down, up } = useAudio(enableSound);

  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [commandIdx, setCommandIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [outputIdx, setOutputIdx] = useState(-1);
  const [phase, setPhase] = useState<
    "idle" | "typing" | "executing" | "outputting" | "pausing" | "done"
  >("idle");
  const [cursorVisible, setCursorVisible] = useState(true);

  const currentCommand = commands[commandIdx] || "";
  const currentOutputs = useMemo(
    () => outputs[commandIdx] || [],
    [outputs, commandIdx],
  );
  const isLastCommand = commandIdx === commands.length - 1;

  useEffect(() => {
    if (!inView || phase !== "idle") return;
    const t = setTimeout(() => setPhase("typing"), initialDelay);
    return () => clearTimeout(t);
  }, [inView, phase, initialDelay]);

  useEffect(() => {
    if (phase !== "typing") return;

    if (charIdx < currentCommand.length) {
      const char = currentCommand[charIdx];
      down(char);
      const t = setTimeout(
        () => {
          up(char);
          setCurrentText(currentCommand.slice(0, charIdx + 1));
          setCharIdx((c) => c + 1);
        },
        typingSpeed + Math.random() * 30,
      );
      return () => clearTimeout(t);
    } else {
      down("Enter");
      const t = setTimeout(() => {
        up("Enter");
        setPhase("executing");
      }, 80);
      return () => clearTimeout(t);
    }
  }, [phase, charIdx, currentCommand, typingSpeed, down, up]);

  useEffect(() => {
    if (phase !== "executing") return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLines((prev) => [...prev, { type: "command", content: currentCommand }]);
    setCurrentText("");

    if (currentOutputs.length > 0) {
      setOutputIdx(0);
      setPhase("outputting");
    } else if (isLastCommand) {
      setPhase("done");
    } else {
      setPhase("pausing");
    }
  }, [phase, currentCommand, currentOutputs.length, isLastCommand]);

  useEffect(() => {
    if (phase !== "outputting") return;

    if (outputIdx >= 0 && outputIdx < currentOutputs.length) {
      const t = setTimeout(() => {
        setLines((prev) => [
          ...prev,
          { type: "output", content: currentOutputs[outputIdx] },
        ]);
        setOutputIdx((i) => i + 1);
      }, 150);
      return () => clearTimeout(t);
    } else if (outputIdx >= currentOutputs.length) {
      const t = setTimeout(() => {
        if (isLastCommand) {
          setPhase("done");
        } else {
          setPhase("pausing");
        }
      }, 300);
      return () => clearTimeout(t);
    }
  }, [phase, outputIdx, currentOutputs, isLastCommand]);

  useEffect(() => {
    if (phase !== "pausing") return;
    const t = setTimeout(() => {
      setCharIdx(0);
      setOutputIdx(-1);
      setCommandIdx((c) => c + 1);
      setPhase("typing");
    }, delayBetweenCommands);
    return () => clearTimeout(t);
  }, [phase, delayBetweenCommands]);

  useEffect(() => {
    const interval = setInterval(() => setCursorVisible((v) => !v), 530);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [lines, phase]);

  const prompt = (
    <span className="text-zinc-400 font-medium select-none">
      <span className="text-sky-600">{username}</span>
      <span className="text-zinc-400">:</span>
      <span className="text-sky-500">~</span>
      <span className="text-zinc-400">$</span>{" "}
    </span>
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "mx-auto w-full max-w-3xl px-4 font-mono text-xs text-left",
        className,
      )}
    >
      <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-2xl">
        {/* Title Bar */}
        <div className="flex items-center gap-2 bg-zinc-50 border-b border-zinc-200 px-4 py-3 select-none">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/80 transition-colors hover:bg-red-600" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80 transition-colors hover:bg-yellow-600" />
            <div className="h-3 w-3 rounded-full bg-green-500/80 transition-colors hover:bg-green-600" />
          </div>
          <div className="flex-1 text-center">
            <span className="truncate text-xs text-zinc-500 font-medium">
              {username} — bash
            </span>
          </div>
          <div className="w-[52px]" />
        </div>

        {/* Terminal Content */}
        <div
          ref={contentRef}
          className="no-visible-scrollbar min-h-[460px] max-h-[500px] overflow-y-auto p-4 font-mono text-zinc-700 bg-white"
        >
          {lines.map((line, i) => (
            <div key={i} className="leading-relaxed whitespace-pre-wrap">
              {line.type === "command" ? (
                <span>
                  {prompt}
                  <SyntaxHighlightedText text={line.content} />
                </span>
              ) : (
                <FormattedOutputLine text={line.content} />
              )}
            </div>
          ))}

          {phase === "typing" && (
            <div className="leading-relaxed whitespace-pre-wrap">
              {prompt}
              <SyntaxHighlightedText text={currentText} />
              <span className="ml-0.5 inline-block h-3.5 w-1.5 bg-zinc-800 align-middle animate-pulse" />
            </div>
          )}

          {(phase === "done" ||
            phase === "pausing" ||
            phase === "outputting") && (
            <div className="leading-relaxed whitespace-pre-wrap">
              {prompt}
              <span
                className={cn(
                  "inline-block h-3.5 w-1.5 bg-zinc-800 align-middle transition-opacity duration-100",
                  !cursorVisible && "opacity-0",
                )}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Terminal({
  children,
  commands = ["npx shadcn@latest init"],
  outputs = {},
  username = "Manus-Macbook",
  className,
  typingSpeed = 50,
  delayBetweenCommands = 800,
  initialDelay = 500,
  enableSound = true,
}: TerminalProps) {
  if (children) {
    return (
      <div
        className={cn(
          "w-full bg-white border border-zinc-200 text-zinc-800 font-mono shadow-xl rounded-2xl p-6 md:p-8 text-left text-xs md:text-sm relative overflow-hidden",
          className
        )}
      >
        <div className="flex gap-1.5 items-center mb-6 shrink-0 select-none">
          <span className="size-3 rounded-full bg-red-500/80" />
          <span className="size-3 rounded-full bg-amber-500/80" />
          <span className="size-3 rounded-full bg-emerald-500/80" />
        </div>
        <div className="space-y-2">
          {children}
        </div>
      </div>
    );
  }

  return (
    <AnimatedTerminal
      commands={commands}
      outputs={outputs}
      username={username}
      className={className}
      typingSpeed={typingSpeed}
      delayBetweenCommands={delayBetweenCommands}
      initialDelay={initialDelay}
      enableSound={enableSound}
    />
  );
}
