import Button from "@/components/ui/button";
import type { HeaderContent } from "@/content/home";

interface HeaderProps {
  content: HeaderContent;
}

export default function Header({ content }: HeaderProps) {
  const { logo, navLinks, actions } = content;

  return (
    <header className="sticky top-0 z-50 bg-silver">
      <div className="mx-auto grid grid-cols-[1fr_auto] h-20 max-w-6xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <div>
          <img
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="h-8 w-auto sm:h-auto"
          />
        </div>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center justify-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-gray-900 transition-colors hover:text-brand-500"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 flex items-center justify-end gap-3 lg:col-span-1">
          {actions.map((cta) => (
            <Button key={cta.href} cta={cta} />
          ))}
        </div>
      </div>
    </header>
  );
}