import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const { sin, cos, PI } = Math;
export default function Fabric({ ar }: { ar: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [stop, pause] = useState(false);
  const state = useRef({ time: 0, x: 0, y: 0, scroll: 0 });
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => pause(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const el = ref.current!,
      ctx = el.getContext("2d");
    if (!ctx) return;
    const g = ctx,
      s = state.current,
      hero = el.parentElement!.querySelector<HTMLElement>(
        ".kinetic, main #home",
      );
    let w = 0,
      h = 0,
      mobile = false,
      frame = 0,
      last = 0,
      tx = 0,
      ty = 0;
    let height = 0,
      hover = 0,
      presence = 0;
    const halo = document.createElement("canvas");
    halo.width = halo.height = 64;
    const c = halo.getContext("2d")!,
      light = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    light.addColorStop(0, "white");
    light.addColorStop(0.14, "#dcfbff");
    light.addColorStop(0.24, "#00bcff");
    light.addColorStop(1, "#0094ff00");
    c.fillStyle = light;
    c.fillRect(0, 0, 64, 64);
    function draw() {
      const t = s.time,
        travel = s.scroll,
        mix = Math.min(1, travel / 530);
      const speed = Math.min(1, Math.abs(scrollY - travel) / 120);
      const phase = t * 0.53 + travel * 0.004,
        side = ar ? 1 : -1;
      const cols = mobile ? 23 : 48,
        rows = mobile ? 16 : 23;
      const range = height * (1 - mix) + h * mix;
      const extension = hero?.id === "home" ? Math.max(0, h - range) : 0;
      const origin = (mobile ? 68 : 82) * (1 - mix);
      const mx = w * (s.x + 1) * 0.5,
        my = h * (s.y + 1) * 0.5;
      function spark(x: number, y: number, r: number) {
        g.drawImage(halo, x - r, y - r, r * 2, r * 2);
      }
      function dot(x: number, y: number, r: number) {
        g.beginPath();
        g.arc(x, y, r, 0, PI * 2);
        g.fill();
      }
      g.clearRect(0, 0, w, h);
      // The perspective grid widens toward the viewer. Scroll advances the wave and its light pulses.
      const grid = Array.from({ length: rows + 1 }, (_, j) => {
        const z = j / rows,
          k = 1 / (1 - 0.57 * z);
        return Array.from({ length: cols + 1 }, (_, i) => {
          const u = (i / cols - 0.5) * 1.24;
          const x =
            0.5 + u * k + 0.034 * sin(z * 5 + phase) + 0.06 * s.x * (z - 0.4);
          const ridge =
            sin(u * 9 + z * 3.4 - phase * 0.65) * 0.13 +
            cos(u * 5 - z * 6 + phase * 0.8) * 0.074;
          const lift =
            (mobile ? (hero?.id === "home" ? 0.23 : 0.42) : 0.24 + 0.31 * u) *
              (1 - mix) +
            0.14 * mix;
          const y =
            lift + 0.34 * z * k + ridge * (mobile ? 0.63 : 1) + s.y * 0.09 * z;
          const px = (0.5 + (x - 0.5) * side) * w,
            py = origin + range * y + extension * z * z;
          const near =
            presence * Math.exp(-((px - mx) ** 2 + (py - my) ** 2) / 15500);
          return { x: px, y: py - 24 * near, z, near };
        });
      });
      for (let j = 0; j <= rows; j++) {
        const line = grid[j],
          z = j / rows;
        const alpha = 0.18 + 0.33 * sin(z * PI) + 0.19 * speed;
        g.strokeStyle = "rgba(0,112,198," + alpha + ")";
        g.lineWidth = 0.6 + z * 0.95;
        g.beginPath();
        line.forEach((p, i) => {
          if (i) {
            g.moveTo(line[i - 1].x, line[i - 1].y);
            g.lineTo(p.x, p.y);
          }
          if (j) {
            g.moveTo(p.x, p.y);
            g.lineTo(grid[j - 1][i].x, grid[j - 1][i].y);
            if (i) {
              g.lineTo(line[i - 1].x, line[i - 1].y);
            }
          }
        });
        g.stroke();
        if (j) {
          g.fillStyle =
            "rgba(14,154,237," +
            (0.035 + 0.068 * sin(phase + z * 5) ** 2) +
            ")";
          g.beginPath();
          for (let i = 1; i < cols; i++) {
            if ((i * 7 + j * 3) % 5 > 1) continue;
            g.moveTo(line[i - 1].x, line[i - 1].y);
            g.lineTo(line[i].x, line[i].y);
            g.lineTo(grid[j - 1][i].x, grid[j - 1][i].y);
          }
          g.fill();
        }
        line.forEach((p, i) => {
          if (p.x < -30 || p.x > w + 30 || p.y < 0 || p.y > h + 30) return;
          const hub = (i * 13 + j * 7) % 31 === 0;
          g.fillStyle = hub ? "#005596" : "#0874bfc4";
          dot(p.x, p.y, (hub ? 4 : 0.95) + z + p.near * 1.9);
          if (hub || p.near > 0.8)
            spark(p.x, p.y, 12 + 6 * sin(phase * 2 + i) + 7 * p.near);
        });
        if (j % 2 === 0) {
          const a = ((t * 0.096 + travel * 0.00042 + j * 0.313) % 1) * cols;
          const index = Math.floor(a),
            p = line[index],
            q = line[index + 1];
          const x = p.x + (q.x - p.x) * (a - index),
            y = p.y + (q.y - p.y) * (a - index);
          spark(x, y, 17 + speed * 10);
        }
      }
      // Elevated routes carry packets between distant junctions.
      for (let i = 0; i < 7; i++) {
        const p = grid[3 + (i % 5)][Math.floor(cols * (0.04 + i * 0.079))];
        const q = grid[6 + ((i * 3) % 8)][Math.floor(cols * (0.35 + i * 0.1))];
        const arch = range * (0.17 + 0.065 * cos(i + phase));
        const at = (v: number) => [
          p.x + (q.x - p.x) * v,
          p.y + (q.y - p.y) * v - 4 * arch * v * (1 - v),
        ];
        g.beginPath();
        g.moveTo(p.x, p.y);
        g.quadraticCurveTo(
          (p.x + q.x) / 2,
          (p.y + q.y) / 2 - 2 * arch,
          q.x,
          q.y,
        );
        g.strokeStyle = "#007bcc85";
        g.lineWidth = 1.25;
        g.stroke();
        for (const point of [p, q]) {
          g.fillStyle = "#005795";
          dot(point.x, point.y, 5);
          spark(point.x, point.y, mobile ? 10 : 15);
        }
        const v = (t * 0.18 + travel * 0.00065 + i * 0.38) % 1;
        const [x, y] = at(v);
        g.fillStyle = "#0097ea";
        for (let n = 1; n < 14 && n * 0.006 < v; n++) {
          const [a, b] = at(v - n * 0.006);
          dot(a, b, 2.6 - n * 0.16);
        }
        spark(x, y, 19);
      }
      // Fade only the reading area of the opening frame.
      if (mix < 1) {
        g.save();
        g.translate(
          mobile ? w * 0.5 : w * (ar ? 0.75 : 0.25),
          mobile ? 184 : origin + height * 0.39,
        );
        g.scale(w * (mobile ? 0.86 : 0.43), height * (mobile ? 0.33 : 0.55));
        const fog = g.createRadialGradient(0, 0, 0, 0, 0, 1);
        fog.addColorStop(0, "#fff");
        fog.addColorStop(0.57, "#ffffffe5");
        fog.addColorStop(1, "#ffffff00");
        g.globalAlpha = 0.93 * (1 - mix);
        g.fillStyle = fog;
        g.fillRect(-1, -1, 2, 2);
        g.restore();
      }
    }
    function size() {
      w = el.clientWidth;
      h = el.clientHeight;
      mobile = w < 761;
      height = hero?.offsetHeight || h;
      const ratio = Math.min(devicePixelRatio, mobile ? 1.5 : 1.6);
      el.width = w * ratio;
      el.height = h * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    }
    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      if (now - last < (mobile ? 32 : 22)) return;
      const dt = Math.min(0.06, (now - last) / 1000),
        ease = 1 - Math.exp(-dt * 6);
      presence += (hover - presence) * ease;
      last = now;
      s.time += dt;
      s.x += (tx - s.x) * ease;
      s.y += (ty - s.y) * ease;
      s.scroll += (Math.max(scrollY, 0) - s.scroll) * ease;
      draw();
    }
    function move(ev: PointerEvent) {
      if (ev.pointerType === "mouse") {
        hover = 1;
        tx = (ev.clientX / w) * 2 - 1;
        ty = (ev.clientY / h) * 2 - 1;
      }
    }
    function reset() {
      hover = 0;
      tx = ty = 0;
    }
    size();
    if (!stop) frame = requestAnimationFrame(loop);
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
    };
  }, [ar, stop]);
  return (
    <>
      <canvas ref={ref} className="threads" aria-hidden="true" />
      <button
        className="freeze"
        aria-label={
          stop
            ? ar
              ? "تشغيل الحركة"
              : "Play motion"
            : ar
              ? "إيقاف الحركة"
              : "Pause motion"
        }
        onClick={() => pause(!stop)}
      >
        {stop ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </>
  );
}
