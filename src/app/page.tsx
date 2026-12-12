"use client";

import dynamic from "next/dynamic";

const Museum = dynamic(() => import("@/components/Museum"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-[#0a0606] flex items-center justify-center">
      <div className="text-white/20 text-sm tracking-widest uppercase animate-pulse">
        Entering gallery...
      </div>
    </div>
  ),
});

export default function Home() {
  return <Museum />;
}
