import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";
import { usePointerTilt } from "./use-pointer-tilt";

/** Interactive 3D tilt for product imagery, with a soft light glare that follows the pointer. */
export function TiltImage({ image, className, priority }: { image: ImageAsset; className?: string; priority?: boolean }) {
  const { ref, onPointerMove, onPointerLeave } = usePointerTilt<HTMLDivElement>(6);
  return (
    <div ref={ref} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} className={cn("perspective-scene", className)}>
      <div
        className="preserve-3d relative overflow-hidden rounded-3xl shadow-lift transition-transform duration-300 ease-out"
        style={{ transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))" }}
      >
        <img src={image.src} alt={image.alt} loading={priority ? "eager" : "lazy"} className="aspect-[4/5] w-full object-cover" width={1024} height={1280} />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 mix-blend-soft-light"
          style={{ background: "radial-gradient(circle at var(--px, 50%) var(--py, 30%), var(--lemon), transparent 55%)" }}
        />
      </div>
    </div>
  );
}
