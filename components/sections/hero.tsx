import Button from "@/components/ui/button";
import type { HeroContent } from "@/content/home";
import { cn } from "@/lib/cn";

interface HeroProps {
  content: HeroContent;
}

const segmentColor = {
  heading: "text-heading",
  brand: "text-brand-500",
} as const;

export default function Hero({ content }: HeroProps) {
  const { titleLines, description, primaryCta, image, dots } = content;

  return (
    <section className="bg-silver" aria-label="Hero">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 pt-16 pb-2 lg:grid-cols-2 lg:gap-20 lg:pt-24">
          <div>
            <h1 className="font-semibold tracking-normal text-[36px] leading-[46px] sm:text-5xl sm:leading-[60px] lg:text-[64px] lg:leading-[76px] lg:whitespace-nowrap">
              {titleLines.map((line) => (
                <span key={line.text} className={cn("block", segmentColor[line.color])}>
                  {line.text}
                </span>
              ))}
            </h1>
            <p className="mt-6 text-base leading-6 text-muted lg:whitespace-nowrap">
              {description}
            </p>
            <div className="mt-8">
              <Button cta={primaryCta} size="lg" />
            </div>
          </div>
          {image?.src ? (
            <div className="flex justify-end">
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="max-w-full h-auto"
              />
            </div>
          ) : null}
        </div>

<div
          className="mx-auto  flex items-center justify-center"
          style={{ gap: dots.gap }}
        >
          {Array.from({ length: dots.count }).map((_, index) => (
            <span
              key={index}
              aria-hidden="true"
              className="mb-4 rounded-full bg-brand-500"
              style={{
                width: dots.size,
                height: dots.size,
                opacity: index === 0 ? dots.activeOpacity : dots.inactiveOpacity,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}