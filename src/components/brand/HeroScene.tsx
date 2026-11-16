import { images } from "@/assets/images";
import { usePointerTilt } from "./use-pointer-tilt";

/**
 * Lightweight CSS-3D hero: two "portal" cards (Zen Space + MAZ Shop) floating in layered
 * depth around a honey sun. No WebGL, no extra dependencies. Respects reduced motion.
 */
export function HeroScene() {
  const { ref, onPointerMove, onPointerLeave } = usePointerTilt<HTMLDivElement>(7);

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="perspective-scene relative mx-auto aspect-square w-full max-w-[560px] select-none"
      aria-hidden="true"
    >
      <div
        className="preserve-3d absolute inset-0 transition-transform duration-500 ease-out"
        style={{ transform: "rotateX(calc(8deg + var(--rx, 0deg))) rotateY(calc(-12deg + var(--ry, 0deg)))" }}
      >
        {/* Sun */}
        <div className="preserve-3d absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2" style={{ transform: "translate(-50%,-50%) translateZ(-120px)" }}>
          <div className="h-full w-full animate-spin-slow rounded-full bg-gradient-ember opacity-90 shadow-lift" />
          <div className="absolute inset-[18%] rounded-full border-[10px] border-lemon/60" />
        </div>

        {/* Zen Space card */}
        <figure
          className="absolute left-[2%] top-[14%] w-[52%] animate-float-slow"
          style={{ transform: "translateZ(40px) rotateZ(-7deg)" }}
        >
          <div className="overflow-hidden rounded-3xl bg-card p-2 shadow-lift">
            <img src={images.learnMindfulness.src} alt="" className="aspect-[4/5] w-full rounded-2xl object-cover" width={1280} height={960} />
            <figcaption className="flex items-center justify-between px-2 pb-1 pt-2.5">
              <span className="font-display text-lg">Zen Space</span>
              <span className="h-2.5 w-2.5 rounded-full bg-olive" />
            </figcaption>
          </div>
        </figure>

        {/* Shop card */}
        <figure
          className="absolute right-[2%] top-[34%] w-[46%] animate-float"
          style={{ transform: "translateZ(110px) rotateZ(6deg)", animationDelay: "-2s" }}
        >
          <div className="overflow-hidden rounded-3xl bg-card p-2 shadow-lift">
            <img src={images.hoodieOlive.src} alt="" className="aspect-[4/5] w-full rounded-2xl object-cover" width={1024} height={1280} />
            <figcaption className="flex items-center justify-between px-2 pb-1 pt-2.5">
              <span className="font-display text-lg">MAZ Shop</span>
              <span className="h-2.5 w-2.5 rounded-full bg-honey" />
            </figcaption>
          </div>
        </figure>

        {/* Decorative floating pieces */}
        <div className="absolute left-[60%] top-[6%] h-14 w-14 animate-float rounded-full bg-lemon shadow-soft" style={{ transform: "translateZ(160px)", animationDelay: "-4s" }} />
        <div className="absolute bottom-[8%] left-[14%] h-16 w-24 animate-float-slow rounded-[100%_0] bg-olive shadow-soft" style={{ transform: "translateZ(140px) rotate(-20deg)" }} />
        <div className="absolute bottom-[14%] right-[10%] h-12 w-12 animate-float rounded-full border-[6px] border-clay" style={{ transform: "translateZ(70px)", animationDelay: "-1s" }} />
        <div className="absolute left-[44%] top-[70%] h-5 w-5 animate-float rounded-full bg-lagoon" style={{ transform: "translateZ(190px)", animationDelay: "-3s" }} />
      </div>
    </div>
  );
}
