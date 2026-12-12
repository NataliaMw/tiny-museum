"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import UploadPanel from "@/components/UploadPanel";
import type { ArtPiece } from "@/lib/types";

const Gallery = dynamic(() => import("@/components/Gallery"), { ssr: false });

const STORAGE_KEY = "tiny-museum-pieces";
const MAX_PIECES = 14;

function loadPieces(): ArtPiece[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function Museum() {
  const [pieces, setPieces] = useState<ArtPiece[]>(loadPieces);
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pieces));
    } catch {
      return;
    }
  }, [pieces]);

  const handleAdd = useCallback((piece: ArtPiece) => {
    setPieces((prev) => {
      if (prev.length >= MAX_PIECES) return prev;
      return [...prev, piece];
    });
  }, []);

  const handleRemove = useCallback((id: string) => {
    setPieces((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const handleReorder = useCallback((fromIndex: number, toIndex: number) => {
    setPieces((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }, []);

  return (
    <main className="fixed inset-0 bg-[#0a0606]">
      <Gallery pieces={pieces} />

      <UploadPanel
        pieces={pieces}
        onAdd={handleAdd}
        onRemove={handleRemove}
        onReorder={handleReorder}
        isOpen={panelOpen}
        onToggle={() => setPanelOpen((o) => !o)}
      />

      {pieces.length === 0 && !panelOpen && (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="text-center">
            <h1 className="text-white/20 text-4xl font-extralight tracking-[0.3em] uppercase mb-4">
              Tiny Museum
            </h1>
            <p className="text-white/10 text-sm tracking-widest">
              Click the gallery icon to add your art
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
