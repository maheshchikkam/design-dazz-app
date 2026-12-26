import { NavLink } from 'react-router-dom';
import { FaAlignJustify } from 'react-icons/fa';
import { useState, useEffect, useRef } from 'react';
import { IoClose } from 'react-icons/io5';

import Logo from '../common/Logo';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/spaces', label: 'Spaces' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [iconClicked, setIconClicked] = useState(false);
  const clickTimerRef = useRef(null);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  // Cleanup icon animation timer on unmount
  useEffect(() => {
    return () => {
      if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    };
  }, []);

  const handleMenuToggle = () => {
    setIconClicked(true);
    setMenuOpen(true);
    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    clickTimerRef.current = setTimeout(() => setIconClicked(false), 300);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header>
      {/* Desktop Header */}
      <div className="hidden md:h-[130px] md:flex">
        <div className="h-full w-[30%] flex flex-row items-center justify-start bg-primary text-white pl-8">
          <NavLink to="/" className="flex flex-row items-center">
            <Logo />
            <div className="flex flex-col items-start justify-center ml-2">
              <span className="font-bold text-sm">DESIGN</span>
              <span className="font-bold text-sm">DAZZ</span>
            </div>
          </NavLink>
        </div>
        <nav
          aria-label="Main navigation"
          className="h-full w-[70%] flex flex-row items-center justify-between bg-secondary font-normal px-[10%]"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive
                  ? 'text-primary font-semibold'
                  : 'text-brown hover:text-primary transition-colors duration-200'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Mobile Header */}
      <div className="flex h-[80px] md:hidden">
        <div className="h-full w-full flex flex-row items-center justify-between bg-primary text-white px-4">
          <NavLink to="/" className="flex flex-row items-center">
            <Logo />
            <div className="flex flex-col items-start ml-2 text-sm font-bold">
              <span>DESIGN</span>
              <span>DAZZ</span>
            </div>
          </NavLink>
          <button
            type="button"
            onClick={handleMenuToggle}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="p-2 text-white cursor-pointer"
          >
            <FaAlignJustify
              className={`text-2xl transition-transform duration-300 hover:scale-110 ${
                iconClicked ? 'rotate-90 scale-110' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 bg-secondary"
        >
          <div className="h-full flex flex-col">
            <div className="flex justify-end p-4">
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="p-2 text-primary cursor-pointer hover:scale-110 transition-transform duration-200"
              >
                <IoClose className="text-4xl" />
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center">
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-8 text-2xl font-semibold text-center"
              >
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      isActive
                        ? 'text-primary font-bold'
                        : 'text-brown hover:text-primary transition-colors duration-200'
                    }
                    onClick={closeMenu}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
