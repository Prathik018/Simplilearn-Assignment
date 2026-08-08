import type { FooterContent } from "@/content/home";

interface FooterProps {
  content: FooterContent;
}

export default function Footer({ content }: FooterProps) {
  const { brand, logo, copyrightLines, socialImage, columns, newsletter } = content;

  return (
    <footer className="bg-[#263238] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
        <div className="flex flex-col gap-10 lg:w-1/2">
          <div className="flex items-center gap-[9.89px]">
            {logo.src ? (
              <img
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="h-[29.67px] w-[191px]"
              />
            ) : null}
            <span className="font-bold text-white leading-[29.67px]">{brand}</span>
          </div>

          <div className="flex max-w-[350px] flex-col gap-2 text-sm leading-5 text-white">
            {copyrightLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          {socialImage.src ? (
            <img
              src={socialImage.src}
              alt={socialImage.alt}
              width={socialImage.width}
              height={socialImage.height}
              className="h-auto w-full max-w-[176px]"
            />
          ) : null}
        </div>

        <div className="grid flex-1 grid-cols-1 min-h-[200px] sm:grid-cols-2 lg:grid-cols-[160px_160px_1fr] gap-[24px]">
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-8 text-[20px] font-bold leading-none text-white">
                {column.title}
              </h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href} className="mb-[14px] last:mb-0">
                    <a
                      href={link.href}
                      className="whitespace-nowrap text-[15px] leading-tight text-[#e8ebed] transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-8 whitespace-nowrap text-[20px] font-bold leading-none text-white">
              {newsletter.title}
            </h3>
            <form className="relative w-full min-w-[280px] max-w-[360px]">
              <input
                type="email"
                aria-label={newsletter.placeholder}
                placeholder={newsletter.placeholder}
                className="h-10 w-full rounded-lg bg-[#566269]/20 px-4 pr-12 text-[15px] text-white outline-none placeholder:text-[#e4e6e7]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center bg-transparent"
              >
                <svg
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-[22px] w-[22px]"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 2L11 13" />
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}