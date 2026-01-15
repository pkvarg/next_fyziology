'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);

  return (
    <nav className="bg-[#fafafa] shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-[5%]">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex justify-center items-center text-2xl uppercase gap-2">
            <Image
              src="/assets/images/logo.png"
              alt="Fyziology - mobilná fyzioterapia Bratislava"
              width={60}
              height={60}
              className="mr-2"
            />
            <div className="flex flex-col leading-none">
              <span
                className="primary-color text-lg tracking-[5px]"
                style={{ fontFamily: "'Coustard', serif", transform: 'translateY(-10px)' }}
              >
                FYZIO
              </span>
              <span
                className="text-2xl font-normal"
                style={{
                  fontFamily: "'Charmonman', serif",
                  background: 'linear-gradient(to bottom, #67bfae 50%, #0c5eb6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textTransform: 'lowercase',
                  transform: 'translate(-34px, 12px)',
                  lineHeight: '2'
                }}
              >
                logy
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-[#333333] hover:text-[#0c5eb6] font-medium text-lg transition-colors">
              Domov
            </Link>

            <div
              className="relative group"
              onMouseEnter={() => setServicesMenuOpen(true)}
              onMouseLeave={() => setServicesMenuOpen(false)}
            >
              <Link href="/sluzby" className="text-[#333333] hover:text-[#0c5eb6] font-medium text-lg transition-colors">
                Naše služby
              </Link>
              {servicesMenuOpen && (
                <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[280px]">
                  <Link href="/sluzby" className="block px-5 py-3 text-[#333333] hover:bg-gray-50 hover:text-[#0c5eb6] transition-colors border-b border-gray-200">
                    Naše služby
                  </Link>
                  <Link href="/sluzby/mobilna-fyzioterapia" className="block px-5 py-3 text-[#333333] hover:bg-gray-50 hover:text-[#0c5eb6] transition-colors border-b border-gray-200">
                    Mobilná a ambulantná fyzioterapia
                  </Link>
                  <Link href="/sluzby/bankovanie" className="block px-5 py-3 text-[#333333] hover:bg-gray-50 hover:text-[#0c5eb6] transition-colors border-b border-gray-200">
                    Bankovanie
                  </Link>
                  <Link href="/sluzby/masaze" className="block px-5 py-3 text-[#333333] hover:bg-gray-50 hover:text-[#0c5eb6] transition-colors">
                    Masáže
                  </Link>
                </div>
              )}
            </div>

            <Link href="/nasi-klienti" className="text-[#333333] hover:text-[#0c5eb6] font-medium text-lg transition-colors">
              Naši klienti
            </Link>

            <Link href="/cennik" className="text-[#333333] hover:text-[#0c5eb6] font-medium text-lg transition-colors">
              Cenník
            </Link>

            <Link href="/kontakt" className="text-[#333333] hover:text-[#0c5eb6] font-medium text-lg transition-colors">
              Kontakt
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className={`w-6 h-0.5 bg-[#0c5eb6] transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-6 h-0.5 bg-[#0c5eb6] transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-6 h-0.5 bg-[#0c5eb6] transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4">
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="text-[#333333] hover:text-[#0c5eb6] py-2 px-4 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Domov
              </Link>

              <div className="flex flex-col">
                <Link
                  href="/sluzby"
                  className="text-[#333333] hover:text-[#0c5eb6] py-2 px-4 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Naše služby
                </Link>
                <div className="pl-8 flex flex-col gap-1">
                  <Link
                    href="/sluzby/mobilna-fyzioterapia"
                    className="text-[#333333] hover:text-[#0c5eb6] py-2 px-4 text-sm transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Mobilná a ambulantná fyzioterapia
                  </Link>
                  <Link
                    href="/sluzby/bankovanie"
                    className="text-[#333333] hover:text-[#0c5eb6] py-2 px-4 text-sm transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Bankovanie
                  </Link>
                  <Link
                    href="/sluzby/masaze"
                    className="text-[#333333] hover:text-[#0c5eb6] py-2 px-4 text-sm transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Masáže
                  </Link>
                </div>
              </div>

              <Link
                href="/nasi-klienti"
                className="text-[#333333] hover:text-[#0c5eb6] py-2 px-4 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Naši klienti
              </Link>

              <Link
                href="/cennik"
                className="text-[#333333] hover:text-[#0c5eb6] py-2 px-4 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Cenník
              </Link>

              <Link
                href="/kontakt"
                className="text-[#333333] hover:text-[#0c5eb6] py-2 px-4 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Kontakt
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
