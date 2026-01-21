"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categories, trendingShows } from "@/constants/data";
import { Category, TrendingShow } from "@/types";
import Button from "../ui/Button";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

const SCROLL_OFFSET = 180;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [showSearchOverlay, setShowSearchOverlay] = useState(false);

  const categoryRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useLockBodyScroll(showSearchOverlay);

  /* ================= FIXED STATE LOGIC ================= */

  const toggleMenu = () => {
    setIsOpen((prev) => {
      const next = !prev;

      if (next) {
        setShowSearchOverlay(false);
      }

      return next;
    });
  };

  const closeOverlay = () => setShowSearchOverlay(false);

  const handleSearchFocus = () => {
    setShowSearchOverlay(true);
    setIsOpen(false);
  };

  /* ==================================================== */

  const handleResultClick = (title: string) => {
    setSearchValue(title);
    closeOverlay();
  };

  const handleCategoryClick = (category: string) => {
    setSearchValue(category);
    closeOverlay();
  };

  const checkScrollButtons = () => {
    if (!categoryRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = categoryRef.current;
    setCanScrollLeft(scrollLeft > 5);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
  };

  const scrollLeft = () =>
    categoryRef.current?.scrollBy({ left: -SCROLL_OFFSET, behavior: "smooth" });

  const scrollRight = () =>
    categoryRef.current?.scrollBy({ left: SCROLL_OFFSET, behavior: "smooth" });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!showSearchOverlay || !categoryRef.current) return;
    checkScrollButtons();
    const ref = categoryRef.current;
    ref.addEventListener("scroll", checkScrollButtons);
    return () => ref.removeEventListener("scroll", checkScrollButtons);
  }, [showSearchOverlay]);

  /* ESC closes search overlay (accessibility only) */
  useEffect(() => {
    if (!showSearchOverlay) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeOverlay();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showSearchOverlay]);

  return (
    <>
      <style jsx global>{`
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .hover-primary:hover {
          color: var(--color-primary);
        }

        .hover-primary-bg:hover {
          background-color: var(--color-primary);
          color: black;
        }
      `}</style>

      <div className="h-8 md:h-11" />

      {/* =================== NAV =================== */}
      <nav
        role="navigation"
        aria-label="Primary navigation"
        className={`relative w-full z-50 text-white py-4 transition-all duration-300 ${
          isScrolled ? "bg-black/60 backdrop-blur-md shadow-lg" : "bg-black"
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-[20px] flex justify-between items-center gap-3">
          {/* LEFT */}
          <div className="flex items-center gap-4 md:gap-8 w-full lg:w-auto max-w-[653px]">
            <Link href="/" aria-label="Go to homepage">
              <Image src="/assets/logo.svg" alt="Logo" width={77} height={40} />
            </Link>

            {/* SEARCH */}
            <div
              className="relative flex-1 max-w-[400px] w-full md:w-[400px]"
              role="search"
            >
              <label htmlFor="navbar-search" className="sr-only">
                Search for events
              </label>

              <input
                id="navbar-search"
                ref={searchInputRef}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={handleSearchFocus}
                placeholder="Search for events"
                aria-haspopup="dialog"
                aria-expanded={showSearchOverlay}
                className="text-base w-full h-10 bg-[#E6E6E6]/10 text-white/70 placeholder-white/70 pl-10 pr-4 rounded-md focus:outline-none"
              />

              <Image
                src="/assets/search.svg"
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
                className="absolute left-3 top-1/2 -translate-y-1/2"
              />
            </div>

            <div
              className="hidden lg:flex items-center gap-2 cursor-pointer hover-primary"
              role="button"
              tabIndex={0}
              aria-label="Change city"
            >
              <span className="text-base font-medium">Malmö</span>
              <Image
                src="/assets/arrow_down.svg"
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
              />
            </div>
          </div>

          {/* RIGHT – DESKTOP */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex md:gap-4 lg:gap-10">
              <Link href="/" className="hover-primary">
                About
              </Link>
              <Link href="/" className="hover-primary">
                Organizers
              </Link>
            </div>
            <div className="flex gap-4">
              <Button variant="outlined" aria-label="Log in">
                Log in
              </Button>
              <Button variant="filled" aria-label="Sign up">
                Sign up
              </Button>
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={toggleMenu}
            className="lg:hidden ml-3"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {/* ================= MOBILE MENU ================= */}
        {isOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden mt-4 border-t border-gray-800"
          >
            <div className="max-w-[1200px] mx-auto px-4 py-6 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <Link href="/" className="hover-primary text-lg">
                  About
                </Link>
                <Link href="/" className="hover-primary text-lg">
                  Organizers
                </Link>
              </div>
              <div className="flex flex-col gap-4">
                <Button variant="outlined" className="w-full">
                  Log in
                </Button>
                <Button variant="filled" className="w-full">
                  Sign up
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* =================== SEARCH OVERLAY =================== */}
      {showSearchOverlay && (
        <>
          {/* BACKDROP */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            onClick={closeOverlay}
            aria-hidden="true"
          />

          {/* DIALOG */}
          <div
            className="fixed top-24 md:top-32 left-0 right-0 bottom-0 z-50 pointer-events-none"
            role="dialog"
            aria-modal="true"
            aria-label="Search results"
          >
            <div className="max-w-[800px] mx-auto px-[20px] h-max pointer-events-auto flex flex-col">
              {/* ================= Categories ================= */}
              <div className="py-6">
                <div className="flex items-center gap-3">
                  {canScrollLeft && (
                    <button
                      onClick={scrollLeft}
                      aria-label="Scroll categories left"
                      className="flex-shrink-0 rounded-full border border-white/40 hover:bg-white/10"
                    >
                      <Image
                        src="/assets/arrow_left.svg"
                        alt=""
                        aria-hidden="true"
                        width={40}
                        height={40}
                        className="rotate-180"
                      />
                    </button>
                  )}

                  <div
                    ref={categoryRef}
                    className="flex-1 flex overflow-x-auto gap-3 no-scrollbar"
                    role="listbox"
                    aria-label="Search categories"
                  >
                    {categories.map((cat: Category) => (
                      <Button
                        key={cat.id}
                        variant="outlined"
                        role="option"
                        aria-label={`Filter by ${cat.label}`}
                        onClick={() => handleCategoryClick(cat.label)}
                        className="rounded-full px-4 py-1.5 text-sm text-white border-white/40 bg-transparent whitespace-nowrap transition hover:bg-white"
                      >
                        {cat.label}
                      </Button>
                    ))}
                  </div>

                  {canScrollRight && (
                    <button
                      onClick={scrollRight}
                      aria-label="Scroll categories right"
                      className="flex-shrink-0 rounded-full border border-white/40 hover:bg-white/10"
                    >
                      <Image
                        src="/assets/arrow_left.svg"
                        alt=""
                        aria-hidden="true"
                        width={40}
                        height={40}
                      />
                    </button>
                  )}
                </div>
              </div>

              {/* ================= Trending ================= */}
              <div className="bg-[#1a1a1a] rounded-t-md shadow-2xl shadow-black/40 flex flex-col max-h-[60vh] h-auto overflow-y-auto">
                <div className="flex-1 overflow-y-auto px-6 py-6 no-scrollbar">
                  <h3 className="text-lg font-normal mb-6 ml-2">
                    Trending Shows
                  </h3>

                  <div className="divide-y divide-white/10" role="list">
                    {trendingShows.map((show: TrendingShow) => (
                      <div
                        key={show.name}
                        role="listitem"
                        tabIndex={0}
                        aria-label={`Select ${show.name}`}
                        onClick={() => handleResultClick(show.name)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleResultClick(show.name);
                          }
                        }}
                        className="flex flex-col sm:flex-row gap-4 py-4 cursor-pointer hover:bg-white/5 rounded-lg px-2 transition focus:outline-none focus:ring-2 focus:ring-white/40"
                      >
                        <div className="w-[50px] sm:w-[100px] h-[50px] sm:h-[100px] bg-gray-700 rounded-full sm:rounded-md flex-shrink-0 relative overflow-hidden">
                          <Image
                            src={show.image}
                            alt={show.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 flex flex-col justify-center gap-2 text-sm sm:text-base">
                          <p className="font-medium">{show.name}</p>

                          <div className="flex items-center gap-2">
                            <Image
                              src="/assets/alarm.svg"
                              alt=""
                              aria-hidden="true"
                              width={16}
                              height={16}
                              className="opacity-60"
                            />
                            <p className="text-white/60 text-sm">
                              {show.date}, {show.time}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <Image
                              src="/assets/location_on.svg"
                              alt=""
                              aria-hidden="true"
                              width={16}
                              height={16}
                              className="opacity-60"
                            />
                            <p className="text-white/60 text-sm">
                              {show.location}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
