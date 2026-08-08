import Button from "@/components/ui/button";
import type { CtaContent } from "@/content/home";

interface CtaProps {
  content: CtaContent;
}

export default function Cta({ content }: CtaProps) {
  const { title, cta } = content;

  return (
    <section className="bg-silver py-8" aria-label={title}>
      <div className="mx-auto flex min-h-[300px] max-w-6xl flex-col items-center justify-center gap-8 px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-semibold text-[36px] leading-[46px] sm:text-[48px] sm:leading-[58px] lg:text-[64px] lg:leading-[76px] text-[#263238]">
          {title}
        </h2>
        <div className="flex justify-center">
          <Button cta={cta} className="w-[178px] gap-2" />
        </div>
      </div>
    </section>
  );
}