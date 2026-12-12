export const ROOM_WIDTH = 16;
export const ROOM_DEPTH = 12;
export const ROOM_HEIGHT = 5;
export const FRAME_GAP = 0.5;

export interface WallSlot {
  position: [number, number, number];
  rotation: [number, number, number];
  maxWidth: number;
}

export function computeSlots(count: number): WallSlot[] {
  const slots: WallSlot[] = [];
  const y = ROOM_HEIGHT / 2 + 0.2;
  const offset = 0.05;

  const walls: { maxSlots: number; getSlot: (i: number, total: number) => WallSlot }[] = [
    {
      maxSlots: 4,
      getSlot: (i, total) => {
        const spacing = (ROOM_WIDTH - 3) / (total + 1);
        const x = -ROOM_WIDTH / 2 + 1.5 + spacing * (i + 1);
        return { position: [x, y, -ROOM_DEPTH / 2 + offset], rotation: [0, 0, 0], maxWidth: spacing - FRAME_GAP };
      },
    },
    {
      maxSlots: 4,
      getSlot: (i, total) => {
        const spacing = (ROOM_WIDTH - 3) / (total + 1);
        const x = ROOM_WIDTH / 2 - 1.5 - spacing * (i + 1);
        return { position: [x, y, ROOM_DEPTH / 2 - offset], rotation: [0, Math.PI, 0], maxWidth: spacing - FRAME_GAP };
      },
    },
    {
      maxSlots: 3,
      getSlot: (i, total) => {
        const spacing = (ROOM_DEPTH - 3) / (total + 1);
        const z = -ROOM_DEPTH / 2 + 1.5 + spacing * (i + 1);
        return { position: [-ROOM_WIDTH / 2 + offset, y, z], rotation: [0, Math.PI / 2, 0], maxWidth: spacing - FRAME_GAP };
      },
    },
    {
      maxSlots: 3,
      getSlot: (i, total) => {
        const spacing = (ROOM_DEPTH - 3) / (total + 1);
        const z = ROOM_DEPTH / 2 - 1.5 - spacing * (i + 1);
        return { position: [ROOM_WIDTH / 2 - offset, y, z], rotation: [0, -Math.PI / 2, 0], maxWidth: spacing - FRAME_GAP };
      },
    },
  ];

  let remaining = count;
  for (const wall of walls) {
    if (remaining <= 0) break;
    const slotsOnWall = Math.min(wall.maxSlots, remaining);
    for (let i = 0; i < slotsOnWall; i++) {
      slots.push(wall.getSlot(i, slotsOnWall));
    }
    remaining -= slotsOnWall;
  }

  return slots;
}
