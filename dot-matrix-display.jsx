import { useState, useRef, useEffect, useCallback } from "react";

const GRID = 16;
const TOTAL = GRID * GRID;

function getCharBitmap(ch) {
  const raw = {
    A: [0b0000110000,0b0001111000,0b0011001100,0b0011001100,0b0110000110,0b0110000110,0b0110000110,0b1111111111,0b1111111111,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011],
    B: [0b1111111100,0b1111111110,0b1100000110,0b1100000110,0b1100000110,0b1111111100,0b1111111110,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000110,0b1111111110,0b1111111100],
    C: [0b0011111110,0b0111111110,0b1110000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1110000000,0b0111111110,0b0011111110],
    D: [0b1111111000,0b1111111100,0b1100001110,0b1100000110,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000110,0b1100001110,0b1111111100,0b1111111000],
    E: [0b1111111111,0b1111111111,0b1100000000,0b1100000000,0b1100000000,0b1111111100,0b1111111100,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1111111111,0b1111111111],
    F: [0b1111111111,0b1111111111,0b1100000000,0b1100000000,0b1100000000,0b1111111100,0b1111111100,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000],
    G: [0b0011111110,0b0111111110,0b1110000000,0b1100000000,0b1100000000,0b1100000000,0b1100011111,0b1100011111,0b1100000011,0b1100000011,0b1100000011,0b1110000110,0b0111111110,0b0011111100],
    H: [0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1111111111,0b1111111111,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011],
    I: [0b1111111111,0b1111111111,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b1111111111,0b1111111111],
    J: [0b0000111111,0b0000111111,0b0000001100,0b0000001100,0b0000001100,0b0000001100,0b0000001100,0b0000001100,0b0000001100,0b1100001100,0b1100001100,0b1110011100,0b0111111000,0b0011110000],
    K: [0b1100000110,0b1100001100,0b1100011000,0b1100110000,0b1101100000,0b1111100000,0b1111100000,0b1101100000,0b1100110000,0b1100011000,0b1100001100,0b1100000110,0b1100000011,0b1100000011],
    L: [0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1111111111,0b1111111111],
    M: [0b1100000011,0b1110000111,0b1111001111,0b1101111011,0b1100110011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011],
    N: [0b1100000011,0b1110000011,0b1111000011,0b1101100011,0b1100110011,0b1100011011,0b1100001111,0b1100000111,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011],
    O: [0b0011111100,0b0111111110,0b1110000111,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1110000111,0b0111111110,0b0011111100],
    P: [0b1111111100,0b1111111110,0b1100000111,0b1100000011,0b1100000011,0b1100000111,0b1111111110,0b1111111100,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000,0b1100000000],
    Q: [0b0011111100,0b0111111110,0b1110000111,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100110011,0b1100011011,0b1110001111,0b0111111110,0b0011111101],
    R: [0b1111111100,0b1111111110,0b1100000111,0b1100000011,0b1100000011,0b1100000111,0b1111111110,0b1111111100,0b1100110000,0b1100011000,0b1100001100,0b1100000110,0b1100000011,0b1100000001],
    S: [0b0011111110,0b0111111111,0b1110000011,0b1100000000,0b1110000000,0b0111111100,0b0011111110,0b0000000111,0b0000000011,0b0000000011,0b0000000011,0b1100000111,0b1111111110,0b0111111100],
    T: [0b1111111111,0b1111111111,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000],
    U: [0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1110000111,0b0111111110,0b0011111100],
    V: [0b1100000011,0b1100000011,0b0110000110,0b0110000110,0b0110000110,0b0011001100,0b0011001100,0b0001111000,0b0001111000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000],
    W: [0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1100110011,0b1100110011,0b1100110011,0b0110110110,0b0110110110,0b0011101100,0b0011101100,0b0011001100,0b0011001100],
    X: [0b1100000011,0b1110000111,0b0110000110,0b0011001100,0b0001101000,0b0000110000,0b0000110000,0b0000110000,0b0001101000,0b0011001100,0b0110000110,0b1110000111,0b1100000011,0b1100000011],
    Y: [0b1100000011,0b1110000111,0b0110000110,0b0011001100,0b0001111000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000],
    Z: [0b1111111111,0b1111111111,0b0000000110,0b0000001100,0b0000011000,0b0000110000,0b0001100000,0b0011000000,0b0110000000,0b1100000000,0b1100000000,0b1100000000,0b1111111111,0b1111111111],
    "0": [0b0011111100,0b0111111110,0b1110000111,0b1100000011,0b1100000111,0b1100001011,0b1100010011,0b1100100011,0b1101000011,0b1110000011,0b1100000011,0b1110000111,0b0111111110,0b0011111100],
    "1": [0b0000110000,0b0001110000,0b0011110000,0b0110110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b1111111111,0b1111111111],
    "2": [0b0011111100,0b0111111110,0b1110000111,0b0000000011,0b0000000110,0b0000001100,0b0000011000,0b0000110000,0b0001100000,0b0011000000,0b0110000000,0b1100000000,0b1111111111,0b1111111111],
    "3": [0b0011111100,0b0111111110,0b1110000111,0b0000000011,0b0000000011,0b0001111110,0b0001111110,0b0000000011,0b0000000011,0b0000000011,0b0000000011,0b1110000111,0b0111111110,0b0011111100],
    "4": [0b0000001100,0b0000011100,0b0000111100,0b0001101100,0b0011001100,0b0110001100,0b1100001100,0b1111111111,0b1111111111,0b0000001100,0b0000001100,0b0000001100,0b0000001100,0b0000001100],
    "5": [0b1111111111,0b1111111111,0b1100000000,0b1100000000,0b1111111100,0b1111111110,0b0000000111,0b0000000011,0b0000000011,0b0000000011,0b0000000011,0b1100000111,0b0111111110,0b0011111100],
    "6": [0b0011111100,0b0111111110,0b1110000111,0b1100000000,0b1100000000,0b1111111100,0b1111111110,0b1100000011,0b1100000011,0b1100000011,0b1100000011,0b1110000111,0b0111111110,0b0011111100],
    "7": [0b1111111111,0b1111111111,0b0000000011,0b0000000110,0b0000001100,0b0000011000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000],
    "8": [0b0011111100,0b0111111110,0b1110000111,0b1100000011,0b1110000111,0b0111111110,0b0111111110,0b1110000111,0b1100000011,0b1100000011,0b1100000011,0b1110000111,0b0111111110,0b0011111100],
    "9": [0b0011111100,0b0111111110,0b1110000111,0b1100000011,0b1100000011,0b1100000011,0b0111111111,0b0011111111,0b0000000011,0b0000000011,0b0000000011,0b1110000111,0b0111111110,0b0011111100],
    "!": [0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000110000,0b0000000000,0b0000000000,0b0000110000,0b0000110000],
    "?": [0b0011111100,0b0111111110,0b1110000111,0b1100000011,0b0000000011,0b0000000110,0b0000011100,0b0000110000,0b0000110000,0b0000110000,0b0000000000,0b0000000000,0b0000110000,0b0000110000],
    ".": [0,0,0,0,0,0,0,0,0,0,0,0,0b0000110000,0b0000110000],
    "-": [0,0,0,0,0,0,0b0111111110,0b0111111110,0,0,0,0,0,0],
    " ": [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  };
  const data = raw[ch] || raw[" "];
  const result = new Array(16).fill(0);
  for (let r = 0; r < 14; r++) { result[r + 1] = data[r] << 3; }
  return result;
}

function charToGrid(ch) {
  const bitmap = getCharBitmap(ch.toUpperCase());
  const grid = new Uint8Array(TOTAL);
  for (let row = 0; row < 16; row++)
    for (let col = 0; col < 16; col++)
      grid[row * 16 + col] = (bitmap[row] >> (15 - col)) & 1;
  return grid;
}

function hslToRgb(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h * 6) % 2) - 1));
  const m = l - c / 2;
  let r, g, b;
  const hue = h * 6;
  if (hue < 1) { r=c;g=x;b=0; } else if (hue < 2) { r=x;g=c;b=0; } else if (hue < 3) { r=0;g=c;b=x; } else if (hue < 4) { r=0;g=x;b=c; } else if (hue < 5) { r=x;g=0;b=c; } else { r=c;g=0;b=x; }
  return [r+m, g+m, b+m];
}
function rgbCss([r,g,b]) { return `rgb(${r*255|0},${g*255|0},${b*255|0})`; }

function Tile({ targetOn, prevOn, state, flipProgress, letterHue, bgHue }) {
  const bgColor = hslToRgb(bgHue, 0.05, 0.75);
  const letterColor = hslToRgb(letterHue, 0.72, 0.52);
  let angle;
  if (state === "flipping") { angle = flipProgress * 180; }
  else { angle = 0; }
  const radians = (angle * Math.PI) / 180;
  const cosA = Math.cos(radians);
  const light = Math.abs(cosA);
  const lighting = 0.35 + 0.65 * light;
  const specular = Math.pow(light, 16) * 0.4;
  const frontOn = state === "waiting" ? prevOn : state === "flipping" ? prevOn : targetOn;
  const backOn = state === "flipping" ? targetOn : targetOn;
  const displayOn = (state === "flipping" && flipProgress >= 0.5) ? backOn : frontOn;
  const base = displayOn ? letterColor : bgColor;
  const r = Math.min(1, base[0] * lighting + specular);
  const g = Math.min(1, base[1] * lighting + specular);
  const b = Math.min(1, base[2] * lighting + specular);
  return (
    <div style={{
      width: "100%", height: "100%", borderRadius: "1.5px",
      backgroundColor: `rgb(${r*255|0},${g*255|0},${b*255|0})`,
      transform: state === "flipping" ? `scaleY(${Math.abs(cosA).toFixed(4)})` : "scaleY(1)",
      boxShadow: displayOn ? `0 0 ${3+specular*6}px rgba(${letterColor[0]*255|0},${letterColor[1]*255|0},${letterColor[2]*255|0},${0.15+specular*0.25})` : "none",
    }} />
  );
}

export default function DotMatrixDisplay() {
  const [currentChar, setCurrentChar] = useState(" ");
  const [speed, setSpeed] = useState(0.04);
  const [letterHue, setLetterHue] = useState(0.833);
  const [bgHue, setBgHue] = useState(0.0);
  const [gapLight, setGapLight] = useState(0.07);
  const [triggerDeg, setTriggerDeg] = useState(45);
  const [stopped, setStopped] = useState(false);

  const tileStateRef = useRef(new Uint8Array(TOTAL));
  const prevGridRef = useRef(new Uint8Array(TOTAL));
  const targetGridRef = useRef(charToGrid(" "));
  const flipProgressRef = useRef(new Float32Array(TOTAL));
  const [, forceRender] = useState(0);
  const animRef = useRef(null);
  const lastTimeRef = useRef(null);
  const speedRef = useRef(speed);
  const triggerFracRef = useRef(triggerDeg / 180);
  const stoppedRef = useRef(false);
  const inputRef = useRef(null);

  useEffect(() => { speedRef.current = speed; }, [speed]);
  useEffect(() => { triggerFracRef.current = triggerDeg / 180; }, [triggerDeg]);
  useEffect(() => { stoppedRef.current = stopped; }, [stopped]);

  const snapshotPrev = useCallback(() => {
    for (let i = 0; i < TOTAL; i++) {
      const st = tileStateRef.current[i];
      if (st === 0 || st === 3) {
        prevGridRef.current[i] = targetGridRef.current[i];
      } else if (st === 2) {
        // Mid-flip: whichever side is showing
        prevGridRef.current[i] = flipProgressRef.current[i] >= 0.5
          ? targetGridRef.current[i] : prevGridRef.current[i];
      }
      // st === 1 (waiting): prevGrid already correct
    }
  }, []);

  const startFlip = useCallback((ch) => {
    const newGrid = charToGrid(ch);
    snapshotPrev();
    targetGridRef.current = newGrid;
    for (let i = 0; i < TOTAL; i++) {
      tileStateRef.current[i] = 1;
      flipProgressRef.current[i] = 0;
    }
    tileStateRef.current[0] = 2;
    // Always resume on new letter
    stoppedRef.current = false;
    setStopped(false);
  }, [snapshotPrev]);

  const handleStop = useCallback(() => {
    if (stoppedRef.current) {
      // Resume
      stoppedRef.current = false;
      setStopped(false);
    } else {
      // Stop: freeze waiting tiles in place, let flipping ones finish
      // Convert all waiting (1) tiles to a "frozen" state
      // We'll use state 4 = frozen (shows prev, won't start)
      for (let i = 0; i < TOTAL; i++) {
        if (tileStateRef.current[i] === 1) {
          // Frozen: commit to showing whatever it currently shows (prev)
          // and mark as done with prev state as its final state
          tileStateRef.current[i] = 3; // done — but it never flipped, so it shows prev
          // We need it to show prev, not target. So update target for this tile to prev.
          targetGridRef.current[i] = prevGridRef.current[i];
        }
      }
      stoppedRef.current = true;
      setStopped(true);
    }
  }, []);

  useEffect(() => {
    let running = true;
    const tick = (now) => {
      if (!running) return;
      if (lastTimeRef.current === null) lastTimeRef.current = now;
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;
      const spd = speedRef.current * 100;
      const tFrac = triggerFracRef.current;
      const isStopped = stoppedRef.current;
      let anyActive = false;

      for (let i = 0; i < TOTAL; i++) {
        const st = tileStateRef.current[i];
        if (st === 1 || st === 2) anyActive = true;
        if (st === 2) {
          // Always let flipping tiles finish their rotation
          flipProgressRef.current[i] = Math.min(1.0, flipProgressRef.current[i] + dt * spd);

          // Only trigger next tile if NOT stopped
          if (!isStopped && flipProgressRef.current[i] >= tFrac) {
            const next = i + 1;
            if (next < TOTAL && tileStateRef.current[next] === 1) {
              tileStateRef.current[next] = 2;
            }
          }

          if (flipProgressRef.current[i] >= 1.0) {
            flipProgressRef.current[i] = 1.0;
            tileStateRef.current[i] = 3;
          }
        }
      }

      if (!anyActive) {
        for (let i = 0; i < TOTAL; i++) {
          if (tileStateRef.current[i] === 3) tileStateRef.current[i] = 0;
        }
      }

      forceRender(v => v + 1);
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => { running = false; if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, []);

  const handleInput = useCallback((e) => {
    const val = e.target.value;
    if (val.length === 0) return;
    const ch = val[val.length - 1];
    setCurrentChar(ch.toUpperCase());
    startFlip(ch);
    setTimeout(() => { if (inputRef.current) inputRef.current.value = ""; }, 10);
  }, [startFlip]);

  const handleKey = useCallback((e) => {
    if (e.key === "Backspace") { setCurrentChar(" "); startFlip(" "); }
  }, [startFlip]);

  const letterCss = rgbCss(hslToRgb(letterHue, 0.72, 0.52));
  const gapCss = rgbCss(hslToRgb(0, 0, gapLight));

  // Count how many tiles are still in motion or waiting
  let activeCount = 0;
  for (let i = 0; i < TOTAL; i++) {
    if (tileStateRef.current[i] === 1 || tileStateRef.current[i] === 2) activeCount++;
  }
  const isAnimating = activeCount > 0;

  return (
    <div style={{
      width: "100vw", height: "100vh", background: "#08080c",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      fontFamily: "'JetBrains Mono','SF Mono',monospace", overflow: "hidden", position: "relative",
    }}>
      <div style={{
        width: "min(78vw, 78vh)", height: "min(78vw, 78vh)",
        display: "grid", gridTemplateColumns: `repeat(${GRID}, 1fr)`, gridTemplateRows: `repeat(${GRID}, 1fr)`,
        gap: "2px", padding: "6px", background: gapCss, borderRadius: "8px",
        boxShadow: "0 4px 60px rgba(0,0,0,0.5)", transition: "background 0.3s",
      }}>
        {Array.from({ length: TOTAL }, (_, i) => {
          const st = tileStateRef.current[i];
          return (
            <Tile key={i}
              targetOn={targetGridRef.current[i] === 1} prevOn={prevGridRef.current[i] === 1}
              state={st === 2 ? "flipping" : st === 1 ? "waiting" : "done"}
              flipProgress={st === 2 ? flipProgressRef.current[i] : 0}
              letterHue={letterHue} bgHue={bgHue}
            />
          );
        })}
      </div>

      <div style={{ marginTop: "14px", color: letterCss, fontSize: "13px", letterSpacing: "4px", opacity: 0.5, textTransform: "uppercase" }}>
        {currentChar === " " ? "—" : currentChar}
      </div>

      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0, padding: "14px 20px",
        background: "linear-gradient(transparent, rgba(8,8,12,0.97) 35%)",
        display: "flex", alignItems: "center", justifyContent: "center", gap: "18px", flexWrap: "wrap",
      }}>
        <input
          ref={inputRef} type="text" onChange={handleInput} onKeyDown={handleKey} autoFocus
          style={{
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "6px", padding: "7px 12px", color: "#e0e0e0", fontSize: "14px",
            fontFamily: "inherit", width: "36px", outline: "none", textAlign: "center",
            caretColor: "rgba(255,255,255,0.6)",
          }}
        />

        <button
          onClick={handleStop}
          style={{
            background: stopped
              ? "rgba(255,255,255,0.12)"
              : isAnimating
                ? "rgba(255,80,80,0.15)"
                : "rgba(255,255,255,0.06)",
            border: `1px solid ${stopped ? "rgba(255,255,255,0.25)" : isAnimating ? "rgba(255,80,80,0.3)" : "rgba(255,255,255,0.1)"}`,
            borderRadius: "6px",
            padding: "6px 14px",
            color: stopped ? "rgba(255,255,255,0.7)" : isAnimating ? "rgba(255,100,100,0.9)" : "rgba(255,255,255,0.3)",
            fontSize: "10px",
            fontFamily: "inherit",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          {stopped ? "▶" : "■"}
        </button>

        <Slider label="Speed" min={0.002} max={0.1} step={0.001} value={speed} onChange={setSpeed} color="#888" />
        <Slider label="Trigger" min={1} max={170} step={1} value={triggerDeg} onChange={setTriggerDeg} color="#6a6a7a" suffix="°" />
        <Slider label="Letter" min={0} max={1} step={0.005} value={letterHue} onChange={setLetterHue} color={letterCss} />
        <Slider label="Tile" min={0} max={1} step={0.005} value={bgHue} onChange={setBgHue} color={rgbCss(hslToRgb(bgHue, 0.05, 0.75))} />
        <Slider label="Gap" min={0} max={1} step={0.005} value={gapLight} onChange={setGapLight} color={gapCss} />
      </div>
    </div>
  );
}

function Slider({ label, min, max, step, value, onChange, color, suffix }) {
  return (
    <label style={{
      display: "flex", alignItems: "center", gap: "6px",
      color: "rgba(255,255,255,0.35)", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase",
    }}>
      {label}{suffix ? <span style={{ opacity: 0.6, fontSize: "9px", marginLeft: "-4px" }}>{Math.round(value)}{suffix}</span> : null}
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ width: "60px", accentColor: color }}
      />
    </label>
  );
}
