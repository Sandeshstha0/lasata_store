/* eslint-disable react-hooks/set-state-in-effect */

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";

import {
  FiHome,
  FiInfo,
  FiMail,
  FiMenu,
  FiX,
  FiChevronDown,
  FiUsers,
  FiAward,
  FiBriefcase,
} from "react-icons/fi";

import { IoPerson } from "react-icons/io5";

export default function Navbar() {
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);

  const dropdownRef = useRef<HTMLLIElement>(null);

  // Navigation items
  const navItems = [
    {
      href: "/",
      label: "Home",
      icon: FiHome,
    },
    {
      href: "#",
      label: "About Us",
      icon: FiInfo,
      dropdown: [
        {
          href: "/about/about",
          label: "About Lasata",
          icon: FiUsers,
        },
        {
          href: "/about/nischal",
          label: "Nischal Shrestha",
          icon: FiAward,
        },
        {
          href: "/about/history",
          label: "Our History",
          icon: FiBriefcase,
        },
      ],
    },
    {
      href: "/headship",
      label: "Headship",
      icon: IoPerson,
    },
    {
      href: "/contact",
      label: "Contact",
      icon: FiMail,
    },
  ];

  // Close menus
  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsAboutDropdownOpen(false);
    setIsMobileAboutOpen(false);
  };

  // Outside click and Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsAboutDropdownOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Close menu after navigation
  useEffect(() => {
    closeMenus();
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isAboutActive = pathname.startsWith("/about");

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 w-full z-50">

       <nav className="w-full h-[76px]
  flex items-center justify-between
  px-5 sm:px-8 lg:px-12
  bg-blue-900/95 backdrop-blur-xl
  border-b border-white/10
  shadow-lg">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0"
            aria-label="Lasata home"
          >
            <div className="relative bg-white rounded-lg p-1.5
              shadow-sm transition-transform duration-300
              hover:scale-105">

              <Image
                src="/1.1.jpg"
                alt="Lasata Department Store"
                width={105}
                height={42}
                priority
                className="w-[90px] sm:w-[105px] h-auto object-contain"
              />

            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <ul className="hidden md:flex items-center gap-1">

            {navItems.map((item) => {
              const Icon = item.icon;

              if (item.dropdown) {
                return (
                  <li
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                  >

                    <button
                      onClick={() =>
                        setIsAboutDropdownOpen(!isAboutDropdownOpen)
                      }
                      aria-expanded={isAboutDropdownOpen}
                      aria-haspopup="true"
                      className={`flex items-center gap-2 px-4 py-2.5
                        rounded-xl text-sm font-medium
                        transition-all duration-300
                        ${
                          isAboutDropdownOpen || isAboutActive
                            ? "bg-white/15 text-white"
                            : "text-blue-100 hover:bg-white/10 hover:text-white"
                        }`}
                    >
                      <Icon size={17} />

                      {item.label}

                      <FiChevronDown
                        size={15}
                        className={`transition-transform duration-300
                          ${
                            isAboutDropdownOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {/* DROPDOWN */}
                    <div
                      className={`absolute top-full left-0 pt-3
                        transition-all duration-200 origin-top
                        ${
                          isAboutDropdownOpen
                            ? "opacity-100 visible translate-y-0"
                            : "opacity-0 invisible -translate-y-2"
                        }`}
                    >
                      <div className="w-60 bg-white rounded-2xl
                        shadow-2xl border border-slate-100
                        overflow-hidden p-2">

                        <div className="px-3 py-2">
                          <p className="text-xs uppercase
                            tracking-widest font-bold text-slate-400">
                            Discover Lasata
                          </p>
                        </div>

                        {item.dropdown.map((subItem) => {
                          const SubIcon = subItem.icon;
                          const active = isActive(subItem.href);

                          return (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              onClick={closeMenus}
                              className={`flex items-center gap-3
                                px-3 py-3 rounded-xl text-sm
                                transition-all duration-200
                                ${
                                  active
                                    ? "bg-blue-50 text-blue-800"
                                    : "text-slate-700 hover:bg-blue-50 hover:text-blue-800"
                                }`}
                            >
                              <span className="w-9 h-9 flex
                                items-center justify-center
                                rounded-lg bg-blue-50 text-blue-700">
                                <SubIcon size={17} />
                              </span>

                              <span className="font-medium">
                                {subItem.label}
                              </span>
                            </Link>
                          );
                        })}

                      </div>
                    </div>

                  </li>
                );
              }

              const active = isActive(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-2 px-4 py-2.5
                      rounded-xl text-sm font-medium
                      transition-all duration-300
                      ${
                        active
                          ? "bg-white text-blue-900 shadow-md"
                          : "text-blue-100 hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    <Icon size={17} />
                    {item.label}
                  </Link>
                </li>
              );
            })}

          </ul>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="md:hidden w-11 h-11 flex items-center
              justify-center rounded-xl bg-white/10
              text-white hover:bg-white/20 transition-colors"
          >
            {isMenuOpen ? <FiX size={23} /> : <FiMenu size={23} />}
          </button>

        </nav>
      </header>

      {/* MOBILE OVERLAY */}
      <div
        onClick={closeMenus}
        className={`fixed inset-0 z-[60] bg-slate-950/60
          backdrop-blur-sm md:hidden transition-opacity duration-300
          ${
            isMenuOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible pointer-events-none"
          }`}
      />

      {/* MOBILE SIDEBAR */}
      <aside
        className={`fixed top-0 right-0 h-full w-[300px]
          max-w-[85vw] bg-white z-[70] shadow-2xl
          md:hidden transform transition-transform duration-300
          ease-in-out
          ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >

        {/* Mobile Header */}
        <div className="bg-blue-900 px-6 py-7">

          <div className="flex items-center justify-between">

            <Link href="/" onClick={closeMenus}>
              <div className="bg-white p-2 rounded-lg">
                <Image
                  src="/1.1.jpg"
                  alt="Lasata Logo"
                  width={100}
                  height={40}
                  className="w-[90px] h-auto object-contain"
                />
              </div>
            </Link>

            <button
              onClick={closeMenus}
              aria-label="Close navigation"
              className="w-10 h-10 flex items-center
                justify-center rounded-xl bg-white/10
                text-white hover:bg-white/20"
            >
              <FiX size={22} />
            </button>

          </div>

          <p className="text-blue-100 text-xs mt-4 tracking-wide">
            Your Local Shopping Destination
          </p>

        </div>

        {/* Mobile Links */}
        <div className="px-4 py-6">

          <p className="text-xs font-bold uppercase
            tracking-widest text-slate-400 px-3 mb-4">
            Navigation
          </p>

          <ul className="space-y-2">

            {navItems.map((item) => {
              const Icon = item.icon;

              if (item.dropdown) {
                return (
                  <li key={item.label}>

                    <button
                      onClick={() =>
                        setIsMobileAboutOpen(!isMobileAboutOpen)
                      }
                      aria-expanded={isMobileAboutOpen}
                      className={`w-full flex items-center
                        justify-between px-3 py-3 rounded-xl
                        font-medium transition-colors
                        ${
                          isAboutActive
                            ? "bg-blue-50 text-blue-800"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={19} />
                        {item.label}
                      </span>

                      <FiChevronDown
                        className={`transition-transform duration-300
                          ${
                            isMobileAboutOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300
                        ${
                          isMobileAboutOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="ml-7 mt-2 pl-4
                          border-l-2 border-blue-100 space-y-1">

                          {item.dropdown.map((subItem) => {
                            const SubIcon = subItem.icon;

                            return (
                              <li key={subItem.href}>
                                <Link
                                  href={subItem.href}
                                  onClick={closeMenus}
                                  className={`flex items-center gap-3
                                    px-3 py-3 rounded-lg text-sm
                                    transition-colors
                                    ${
                                      isActive(subItem.href)
                                        ? "bg-blue-50 text-blue-800"
                                        : "text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                  <SubIcon size={16} />
                                  {subItem.label}
                                </Link>
                              </li>
                            );
                          })}

                        </ul>
                      </div>
                    </div>

                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMenus}
                    className={`flex items-center gap-3
                      px-3 py-3 rounded-xl font-medium
                      transition-colors
                      ${
                        isActive(item.href)
                          ? "bg-blue-50 text-blue-800"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                  >
                    <Icon size={19} />
                    {item.label}
                  </Link>
                </li>
              );
            })}

          </ul>

        </div>

        {/* Mobile Footer */}
        <div className="absolute bottom-0 left-0 right-0
          p-6 border-t border-slate-100">

          <p className="text-xs text-slate-400 text-center">
            © {new Date().getFullYear()} Lasata Department Store
          </p>

          <p className="text-xs text-blue-700 text-center mt-1">
            Quality • Convenience • Satisfaction
          </p>

        </div>

      </aside>

      {/* NAVBAR SPACING */}
      <div className="h-[76px]" />
    </>
  );
}
