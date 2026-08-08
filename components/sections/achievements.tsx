import type { AchievementContent } from "@/content/home";
import { cn } from "@/lib/cn";

interface AchievementsProps {
  content: AchievementContent;
}

const segmentColor = {
  heading: "text-heading",
  brand: "text-brand-500",
} as const;

export default function Achievements({ content }: AchievementsProps) {
  const { titleLines, description, stats } = content;

  return (
    <section className="bg-silver py-20" aria-label="Achievements">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="max-w-[540px] gap-2">
            <h2 className="font-semibold text-[28px] leading-9 sm:text-[36px] sm:leading-[44px] tracking-normal">
              {titleLines.map((line) => (
                <span key={line.text} className={cn("block", segmentColor[line.color])}>
                  {line.text}
                </span>
              ))}
            </h2>
            <p className="mt-4 text-base leading-6 text-[#18191F]">
              {description}
            </p>
          </div>

          <div className="grid w-full max-w-[540px] grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="grid w-full grid-cols-[48px_auto] items-center gap-4">
                {stat.icon.src ? (
                  <img
                    src={stat.icon.src}
                    alt={stat.icon.alt}
                    width={48}
                    height={48}
                    className="h-12 w-12"
                  />
                ) : null}
                <div>
                  <p className="font-bold text-[28px] leading-9 text-heading">
                    {stat.value}
                  </p>
                  <p className="text-sm leading-5 text-muted">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}