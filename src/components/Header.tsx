'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Transition } from '@headlessui/react';
import { HiBars3, HiOutlinePhone, HiOutlineXMark } from 'react-icons/hi2';
import clsx from 'clsx';
import Container from './Container';
import Logo from './shared/Logo';
import { menuItems } from '@/data/menuItems';
import { siteDetails } from '@/data/siteDetails';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={clsx(
        'transition-all duration-200',
        isHome ? 'bg-black/28 text-white backdrop-blur-md' : 'border-b border-border bg-white/92 text-foreground backdrop-blur-xl',
      )}>
        <Container>
          <nav className="flex items-center justify-between py-4 lg:py-5">
            <Logo priority />
            <div className="hidden items-center gap-8 lg:flex">
              <ul className="flex items-center gap-7">
                {menuItems.map((item) => (
                  <li key={item.text}>
                    <Link
                      href={item.url}
                      className={clsx(
                        'text-sm font-semibold tracking-[0.08em] transition-colors',
                        pathname === item.url
                          ? 'text-primary'
                          : isHome
                            ? 'text-white hover:text-white/80'
                            : 'text-foreground hover:text-primary',
                      )}
                    >
                      {item.text}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={siteDetails.primaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-primary bg-primary px-5 py-3 text-sm font-semibold tracking-[0.08em] text-white shadow-[0_18px_40px_-22px_rgba(139,30,45,0.85)] transition hover:bg-primary-accent"
              >
                {siteDetails.primaryCta.label}
              </Link>
            </div>
            <div className="flex items-center gap-3 lg:hidden">
              <a
                href={`tel:${siteDetails.phoneHref}`}
                className={clsx(
                  'inline-flex h-11 w-11 items-center justify-center rounded-full border',
                  isHome ? 'border-white/25 bg-white/10 text-white' : 'border-border bg-white text-foreground',
                )}
              >
                <HiOutlinePhone className="h-5 w-5" />
              </a>
              <button
                onClick={() => setIsOpen((v) => !v)}
                type="button"
                className={clsx(
                  'inline-flex h-11 w-11 items-center justify-center rounded-full border',
                  isHome ? 'border-white/25 bg-white/10 text-white' : 'border-border bg-white text-foreground',
                )}
                aria-label="Toggle navigation"
                aria-controls="mobile-menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <HiOutlineXMark className="h-6 w-6" /> : <HiBars3 className="h-6 w-6" />}
              </button>
            </div>
          </nav>
        </Container>
      </div>
      <Transition
        show={isOpen}
        enter="transition duration-200 ease-out"
        enterFrom="opacity-0 -translate-y-2"
        enterTo="opacity-100 translate-y-0"
        leave="transition duration-150 ease-in"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 -translate-y-2"
      >
        <div id="mobile-menu" className="border-b border-border bg-white/98 lg:hidden">
          <Container className="py-5">
            <ul className="space-y-3">
              {menuItems.map((item) => (
                <li key={item.text}>
                  <Link
                    href={item.url}
                    onClick={() => setIsOpen(false)}
                    className={clsx(
                      'block rounded-2xl px-4 py-3 text-sm font-semibold tracking-[0.08em] transition-colors',
                      pathname === item.url ? 'bg-soft text-primary' : 'text-foreground hover:bg-soft hover:text-primary',
                    )}
                  >
                    {item.text}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={siteDetails.primaryCta.href}
                  onClick={() => setIsOpen(false)}
                  className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold tracking-[0.08em] text-white transition hover:bg-primary-accent"
                >
                  {siteDetails.primaryCta.label}
                </Link>
              </li>
            </ul>
          </Container>
        </div>
      </Transition>
    </header>
  );
};

export default Header;
