export const heroBackdrop = "/hero/tramonto.jpg";
export const heroRoomImages = [
  [
    "/hero/passion.jpg",
    "/hero/passion-2.jpg",
    "/hero/passion-3.jpg",
    "/hero/passion-4.jpg",
  ],
  [
    "/hero/infinity.jpg",
    "/hero/infinity-2.jpg",
    "/hero/infinity-3.jpg",
    "/hero/infinity-4.jpg",
  ],
] as const;

export const clamp = (x: number) => Math.max(0, Math.min(x, 1));
export const smooth = (x: number) => {
  const value = clamp(x);
  return value * value * (3 - 2 * value);
};
export const ease = (x: number) => 1 - (1 - clamp(x)) ** 3;
