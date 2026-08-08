import type { CommunityContent } from "@/content/home";

interface CommunityProps {
  content: CommunityContent;
}

export default function Community({ content }: CommunityProps) {
  const { headingLines, description, items } = content;

  return (
    <section className="py-16" aria-label={headingLines.join(" ")}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-semibold text-[28px] leading-9 sm:text-[36px] sm:leading-[44px] text-heading">
          {headingLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-2 text-center text-[14px] leading-5 text-muted sm:text-base sm:leading-6">
          {description}
        </p>

        <ul className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:justify-items-center lg:items-stretch">
          {items.map((item) => (
            <li key={item.title} className="mx-auto flex h-[260px] w-full max-w-[299px] flex-col items-center gap-2 px-8 py-6 text-center shadow-[0px_2px_4px_0px_#ABBED133] rounded-lg lg:mx-0">
              {item.icon.src ? (
                <img
                  src={item.icon.src}
                  alt={item.icon.alt}
                  width={item.icon.width}
                  height={item.icon.height}
                />
              ) : null}
              <h3 className="flex min-h-[72px] items-end font-bold text-[28px] leading-9 text-heading">
                {item.title}
              </h3>
              <p className="text-[14px] leading-5 text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}