import Image from "next/image"
import { cn } from "@/lib/utils"

interface NotchedCardProps {
  image?: { src: string; alt: string }
  sizes?: string
  children: React.ReactNode
  className?: string
  bodyClassName?: string
}

/**
 * White card with a framed square image and semicircle "bottle neck" notches at the seam (PRD §4.4 #3).
 * The outer div is the size container so the mask can place the notch at 100cqw.
 */
export function NotchedCard({ image, sizes = "(min-width: 1024px) 380px, 90vw", children, className, bodyClassName }: NotchedCardProps) {
  return (
    <div className={cn("@container h-full", className)}>
      <div className={cn("flex h-full flex-col rounded-2xl bg-card shadow-[0_1px_0_rgb(0_0_0/0.03)] transition-shadow duration-500", image && "notched")}>
        {image && (
          <div className="p-2 pb-0">
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={sizes}
                className="object-cover transition-transform duration-500 ease-(--ease-luxe) group-hover/card:scale-[1.04]"
              />
            </div>
          </div>
        )}
        <div className={cn("flex flex-1 flex-col px-4 pt-5 pb-5 md:px-5", bodyClassName)}>{children}</div>
      </div>
    </div>
  )
}
