import type { CustomersContent } from "@/content/home";

interface CustomersProps {
  content: CustomersContent;
}

export default function Customers({ content }: CustomersProps) {
  const { profile, quote, name, designation, logosImage, meetText, meetHref } = content;

  return (
    <section className="bg-silver py-20" aria-label="Customers">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[auto_1fr]">
          <div>
            {profile.src ? (
              <img
                src={profile.src}
                alt={profile.alt}
                width={profile.width}
                height={profile.height}
                className="mx-auto h-auto w-full max-w-[326px] rounded-lg shadow-[0px_8px_16px_0px_#ABBED166]"
              />
            ) : null}
          </div>

          <div className="flex w-full max-w-[748px] flex-col gap-8">
            <div className="flex flex-col gap-4">
              <p className="font-medium text-base leading-6 text-justify text-muted">{quote}</p>
              <div>
                <p className="font-semibold text-[20px] leading-7 text-brand-500">
                  {name}
                </p>
                <p className="text-base leading-6 text-[#89939E]">{designation}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-[32px]">
              {logosImage.src ? (
                <img
                  src={logosImage.src}
                  alt={logosImage.alt}
                  width={logosImage.width}
                  height={logosImage.height}
                  className="h-12 w-auto max-w-[60%]"
                />
              ) : null}
              <a
                href={meetHref}
                className="flex shrink-0 items-center gap-[10px] font-semibold text-[20px] leading-7 text-brand-500 hover:text-brand-600"
              >
                {meetText} {"→"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}