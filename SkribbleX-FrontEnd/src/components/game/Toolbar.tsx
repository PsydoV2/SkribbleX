// src/components/game/Toolbar.tsx
"use client";
import { LuBrush, LuPaintBucket, LuUndo2, LuTrash2 } from "react-icons/lu";
import type { DrawTool } from "./CanvasBoard";
import styles from "@/styles/Toolbar.module.css";

const COLORS = [
  "#000000",
  "#ffffff",
  "#808080",
  "#c0c0c0",
  "#ff4444",
  "#ff9900",
  "#ffee00",
  "#00cc44",
  "#00bbff",
  "#3355ff",
  "#aa00ff",
  "#ff44aa",
  "#8b4513",
  "#228b22",
  "#008080",
  "#000080",
];

/** Brush sizes in canvas units (the board is 1200 units wide). */
export const SIZES = [6, 12, 20, 32, 48];

interface ToolbarProps {
  color: string;
  brushSize: number;
  tool: DrawTool;
  onColor: (c: string) => void;
  onSize: (s: number) => void;
  onTool: (t: DrawTool) => void;
  onUndo: () => void;
  onClear: () => void;
}

export default function Toolbar({
  color,
  brushSize,
  tool,
  onColor,
  onSize,
  onTool,
  onUndo,
  onClear,
}: ToolbarProps) {
  return (
    <div className={styles.toolbar}>
      {/* Tools */}
      <div className={styles.group}>
        <button
          className={`${styles.tool} ${tool === "brush" ? styles.toolActive : ""}`}
          onClick={() => onTool("brush")}
          title="Brush"
          aria-label="Brush"
          aria-pressed={tool === "brush"}
        >
          <LuBrush />
        </button>
        <button
          className={`${styles.tool} ${tool === "fill" ? styles.toolActive : ""}`}
          onClick={() => onTool("fill")}
          title="Fill"
          aria-label="Fill"
          aria-pressed={tool === "fill"}
        >
          <LuPaintBucket />
        </button>
      </div>

      <span className={styles.divider} />

      {/* Colours */}
      <div className={styles.palette}>
        {COLORS.map((c) => (
          <button
            key={c}
            className={`${styles.swatch} ${c === color ? styles.swatchActive : ""}`}
            style={{ "--swatch": c } as React.CSSProperties}
            onClick={() => onColor(c)}
            title={c}
            aria-label={`Colour ${c}`}
          />
        ))}
      </div>

      <span className={styles.divider} />

      {/* Brush sizes */}
      <div className={styles.group}>
        {SIZES.map((s, i) => (
          <button
            key={s}
            className={`${styles.tool} ${s === brushSize ? styles.toolActive : ""}`}
            onClick={() => onSize(s)}
            title={`Size ${i + 1}`}
            aria-label={`Brush size ${i + 1}`}
          >
            <span
              className={styles.sizeDot}
              style={{ width: 4 + i * 4, height: 4 + i * 4, background: color }}
            />
          </button>
        ))}
      </div>

      <span className={styles.divider} />

      {/* Actions */}
      <div className={styles.group}>
        <button className={styles.tool} onClick={onUndo} title="Undo (Ctrl+Z)" aria-label="Undo">
          <LuUndo2 />
        </button>
        <button
          className={`${styles.tool} ${styles.danger}`}
          onClick={onClear}
          title="Clear canvas"
          aria-label="Clear canvas"
        >
          <LuTrash2 />
        </button>
      </div>
    </div>
  );
}
