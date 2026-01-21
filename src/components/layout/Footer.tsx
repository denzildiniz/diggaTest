import React from "react";
import Image from "next/image";
import Link from "next/link";
import { footerLinks, socialLinks } from "@/constants/data";
import { FooterColumn, SocialLink } from "@/types";
import Button from "../ui/Button";

const Footer: React.FC = () => {
  return (
    <footer
      className="relative w-full"
      aria-labelledby="footer-heading"
      role="contentinfo"
    >
      {/* Screen-reader anchor */}
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>

      {/* Background */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] bg-gradient-to-br from-black to-[#E5492A]"
        aria-hidden="true"
      >
        <Image
          src="/assets/Footer.svg"
          alt=""
          role="presentation"
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-[1440px]">
        <div className="mx-auto max-w-[1240px] px-[20px]">
          {/* Links */}
          <nav className="pt-[80px]" aria-label="Footer navigation">
            <div className="grid grid-cols-2 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {footerLinks.map((column: FooterColumn, columnIndex: number) => (
                <div key={columnIndex} className="flex flex-col">
                  <h3 className="mb-[32px] text-sm font-medium leading-[150%] uppercase text-white/80">
                    {column.title}
                  </h3>

                  <ul className="flex flex-col gap-[16px] text-base font-medium leading-[150%] text-white">
                    {column.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link
                          href={link.href}
                          className="transition-colors duration-200 hover-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          {/* Divider */}
          <div
            className="mt-[34px] h-[2px] w-full bg-gradient-to-r from-white/75 to-[#999999]/75 opacity-25"
            aria-hidden="true"
          />

          {/* Newsletter */}
          <section
            className="flex flex-col gap-[40px] pb-[72px] pt-14 md:flex-row md:items-center md:justify-between"
            aria-labelledby="newsletter-title"
          >
            <div className="max-w-[545px]">
              <h3
                id="newsletter-title"
                className="mb-1 text-2xl font-medium leading-[150%] text-white"
              >
                Never miss an update
              </h3>
              <p className="text-base font-normal leading-[150%] text-white opacity-80">
                Join our newsletter to stay updated on exciting community
                events! Get regular updates, exclusive invites, and insider
                info. Sign up today to be the first to know!
              </p>
            </div>

            <form
              className="flex w-full max-w-[388px] flex-col justify-center"
              aria-label="Newsletter signup"
            >
              <div className="flex items-center gap-[8px]">
                <div className="flex h-[44px] flex-1 overflow-hidden rounded-full bg-white/10">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="example@gmail.com"
                    className="w-full bg-transparent px-4 text-sm text-white placeholder:text-white/50 focus:outline-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="filled"
                  className="py-3 px-5 text-white font-regular leading-[150%] text-sm"
                >
                  Join
                </Button>
              </div>

              <label
                htmlFor="marketing-consent"
                className="mt-3 flex items-center gap-2 text-sm font-normal leading-[150%] text-white/60 cursor-pointer"
              >
                <input
                  id="marketing-consent"
                  type="checkbox"
                  className="h-4 w-4 appearance-none rounded-sm border border-white/30 bg-white/10 checked:border-[#E5492A] checked:bg-[#E5492A] focus:outline-none cursor-pointer"
                />
                I agree to receive marketing emails from Digga
              </label>
            </form>
          </section>

          {/* Bottom bar */}
          <div className="flex flex-col gap-[24px] pb-[40px] md:flex-row md:items-center md:justify-between">
            <div className="flex gap-[16px] text-sm text-white/70 sm:flex-row sm:gap-[40px]">
              <span>&copy; Digga</span>
              <Link
                href="#"
                className="transition-colors hover-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Terms of Use
              </Link>
              <Link
                href="#"
                className="transition-colors hover-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Privacy Policy
              </Link>
            </div>

            <div className="flex items-center gap-10">
              {socialLinks.map((social: SocialLink, index: number) => (
                <Link
                  key={index}
                  href={social.href}
                  aria-label={social.alt}
                  className="transition-colors hover-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Image
                    src={social.src}
                    alt=""
                    role="presentation"
                    width={24}
                    height={24}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
