import Button from "@/components/ui/button";
import type { CalendarContent } from "@/content/home";

interface CalendarProps {
  content: CalendarContent;
}

export default function Calendar({ content }: CalendarProps) {
  const { image, title, description, cta } = content;

  return (
    <section className="py-20" aria-label={title}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="flex justify-center">
            {image.src ? (
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="h-auto w-full max-w-full lg:max-w-none"
              />
            ) : null}
          </div>
          <div>
            <h2 className="font-semibold text-[28px] leading-9 sm:text-[36px] sm:leading-[44px] text-heading">
              {title}
            </h2>
            <p className="mt-4 text-[14px] leading-5 text-justify text-muted sm:text-justify">{description}</p>
            <div className="mt-8">
              <Button cta={cta} size="lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}