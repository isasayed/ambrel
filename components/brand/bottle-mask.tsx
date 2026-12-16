import Image from "next/image"
import { cn } from "@/lib/utils"

const ratio = { stepped: "aspect-[500/620]", flask: "aspect-[320/520]", bottle: "aspect-[200/340]" }
const mask = { stepped: "mask-stepped", flask: "mask-flask", bottle: "mask-bottle" }

interface BottleMaskProps {
  variant: keyof typeof ratio
  src: string
  alt: string
  preload?: boolean
  sizes?: string
  className?: string
  imageClassName?: string
}

/** Photo clipped to a perfume-bottle silhouette (PRD §4.4 #4). Fixed aspect ratio → no CLS. */
export function BottleMask({ variant, src, alt, preload, sizes = "(min-width: 1024px) 500px, 90vw", className, imageClassName }: BottleMaskProps) {
  return (
    <div className={cn("relative overflow-hidden", ratio[variant], mask[variant], className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  )
}
