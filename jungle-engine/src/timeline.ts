import vo from './vo.json';
export const FPS = 30;
export const LINE_START: Record<string, number> = {l1: 1.9, l2: 4.4, l3: 10.95, l4: 13.7};
export const lines = (vo as any[]).map((l) => ({...l, start: LINE_START[l.id]}));
export const T = {
  walkIn: [0.6, 3.2],
  zipIn: [9.95, 10.55],
  zipOut: [13.15, 13.55],
  walkOut: 16.4,
  leak: 17.75,
  card: 18.25,
  end: 22.5,
};
export const words = lines.flatMap((l) => l.words.map((w: any) => ({w: w.w, who: l.who, s: l.start + w.s, e: l.start + w.e})));
export const speaking = (who: string, t: number) =>
  words.some((w) => w.who === who && t >= w.s - 0.03 && t <= w.e + 0.02);
