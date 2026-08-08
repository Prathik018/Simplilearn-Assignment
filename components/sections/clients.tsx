import type { ClientContent } from "@/content/home";

interface ClientsProps {
  content: ClientContent;
}

export default function Clients({ content }: ClientsProps) {
  const { heading, description, logosImage } = content;

  return (
    <section className="py-16" aria-label={heading}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-semibold text-[28px] leading-9 sm:text-[36px] sm:leading-[44px] text-heading">
          {heading}
        </h2>
        <p className="mt-2 text-center text-[14px] leading-5 text-muted sm:text-base sm:leading-6">
          {description}
        </p>
        <div className="mt-8 flex justify-between">
          {logosImage.src ? (
            <img
              src={logosImage.src}
              alt={logosImage.alt}
              width={logosImage.width}
              height={logosImage.height}
              className="mx-auto h-auto w-full max-w-full lg:mx-0"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}