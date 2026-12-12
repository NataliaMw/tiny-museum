"use client";

import { useRef, useCallback } from "react";
import type { ArtPiece } from "@/lib/types";

interface UploadPanelProps {
  pieces: ArtPiece[];
  onAdd: (piece: ArtPiece) => void;
  onRemove: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const MAX_EDGE = 1024;

function shrinkToJpeg(img: HTMLImageElement) {
  const scale = Math.min(1, MAX_EDGE / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.round(img.naturalWidth * scale);
  const height = Math.round(img.naturalHeight * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(img, 0, 0, width, height);
  return { dataUrl: canvas.toDataURL("image/jpeg", 0.85), width, height };
}

export default function UploadPanel({ pieces, onAdd, onRemove, onReorder, isOpen, onToggle }: UploadPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const dragItem = useRef<number | null>(null);

  const handleFiles = useCallback(
    (files: FileList) => {
      Array.from(files).forEach((file) => {
        if (!file.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = (e) => {
          const dataUrl = e.target?.result as string;
          const img = new Image();
          img.onload = () => {
            const piece: ArtPiece = {
              id: crypto.randomUUID(),
              name: file.name.replace(/\.[^.]+$/, ""),
              ...shrinkToJpeg(img),
            };
            onAdd(piece);
          };
          img.src = dataUrl;
        };
        reader.readAsDataURL(file);
      });
    },
    [onAdd]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      if (e.dataTransfer.files.length > 0) {
        handleFiles(e.dataTransfer.files);
      }
    },
    [handleFiles]
  );

  const handleDragStart = (index: number) => {
    dragItem.current = index;
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (dragItem.current !== null && dragItem.current !== index) {
      onReorder(dragItem.current, index);
      dragItem.current = index;
    }
  };

  const handleDragEnd = () => {
    dragItem.current = null;
  };

  return (
    <>
      <button
        onClick={onToggle}
        className="fixed top-6 right-6 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 cursor-pointer"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          {isOpen ? (
            <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          ) : (
            <>
              <rect x="2" y="3" width="7" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
              <rect x="11" y="3" width="7" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
              <rect x="2" y="11" width="7" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
              <rect x="11" y="11" width="7" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
            </>
          )}
        </svg>
      </button>

      <div
        className={`fixed top-0 right-0 h-full w-80 bg-black/80 backdrop-blur-xl border-l border-white/10 z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 pt-20 h-full flex flex-col">
          <h2 className="text-white/90 text-lg font-light tracking-widest uppercase mb-6">Collection</h2>

          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => inputRef.current?.click()}
            className="border border-dashed border-white/20 rounded-lg p-6 text-center cursor-pointer hover:border-white/40 hover:bg-white/5 transition-all duration-300 mb-6"
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => e.target.files && handleFiles(e.target.files)}
            />
            <div className="text-white/40 text-sm">
              <p className="mb-1">Drop images here</p>
              <p className="text-white/20 text-xs">or click to browse</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 scrollbar-thin">
            {pieces.map((piece, index) => (
              <div
                key={piece.id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className="flex items-center gap-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-200 group cursor-grab active:cursor-grabbing"
              >
                <div className="text-white/20 text-xs w-4 text-center">{index + 1}</div>
                <img
                  src={piece.dataUrl}
                  alt={piece.name}
                  className="w-10 h-10 object-cover rounded"
                />
                <span className="flex-1 text-white/60 text-sm truncate">{piece.name}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(piece.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 text-white/30 hover:text-red-400 transition-all duration-200 p-1 cursor-pointer"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {pieces.length > 0 && (
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-white/20 text-xs text-center">
                {pieces.length} piece{pieces.length !== 1 ? "s" : ""} displayed &middot; max 14
              </p>
            </div>
          )}

          {pieces.length === 0 && (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-white/15 text-sm text-center leading-relaxed">
                Your gallery is empty.<br />Upload some art to begin.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
