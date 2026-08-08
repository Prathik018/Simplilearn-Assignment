import Button from "@/components/ui/button";
import type { CommunityUpdateContent } from "@/content/home";

interface CommunityUpdateProps {
  content: CommunityUpdateContent;
}

export default function CommunityUpdate({ content }: CommunityUpdateProps) {
  const { heading, description, items } = content;

  return (
    <section className="py-20" aria-label={heading}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-semibold text-[28px] leading-9 sm:text-[36px] sm:leading-[44px] text-heading">
            {heading}
          </h2>
          <p className="mt-2 text-[14px] leading-5 text-muted sm:text-base sm:leading-6">{description}</p>
        </div>

        <div className="mt-12 grid gap-[28px] sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="relative w-full">
              {item.image.src ? (
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  width={368}
                  height={286}
                  className="block w-full rounded-lg object-cover"
                />
              ) : null}

              <div className="relative z-10 mx-auto mt-[-88px] flex min-h-[176px] w-[80%] max-w-[317px] flex-col items-center justify-between gap-4 rounded-lg bg-silver px-4 py-4 text-center shadow-[0px_8px_16px_0px_#ABBED166]">
                <h3 className="mx-auto max-w-[290px] text-center font-semibold text-[20px] leading-7 text-[#707070]">
                  {item.title}
                </h3>
                <Button
                  cta={item.cta}
                  className="text-[21px] leading-none font-semibold"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}