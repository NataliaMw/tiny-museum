import { describe, expect, it } from "vitest";
import { computeSlots, ROOM_DEPTH, ROOM_WIDTH } from "@/lib/layout";

describe("computeSlots", () => {
  it("returns one slot per piece up to the 14 the room holds", () => {
    for (let count = 0; count <= 14; count++) {
      expect(computeSlots(count)).toHaveLength(count);
    }
  });

  it("never returns more than 14 slots", () => {
    expect(computeSlots(40)).toHaveLength(14);
  });

  it("keeps every frame inside the room", () => {
    for (const { position } of computeSlots(14)) {
      expect(Math.abs(position[0])).toBeLessThanOrEqual(ROOM_WIDTH / 2);
      expect(Math.abs(position[2])).toBeLessThanOrEqual(ROOM_DEPTH / 2);
    }
  });

  it("never puts two frames in the same spot", () => {
    const spots = computeSlots(14).map((s) => s.position.join(","));
    expect(new Set(spots).size).toBe(14);
  });
});

describe("frame width", () => {
  it("leaves room between neighbours on the same wall", () => {
    for (const slot of computeSlots(14)) {
      expect(slot.maxWidth).toBeGreaterThan(1);
    }
  });
});
