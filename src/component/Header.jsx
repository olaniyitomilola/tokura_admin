import React, { useState } from 'react';
import NavLink from './NavLink';
import logo from '../assets/logo.png';

const navLinks = [
  { name: 'Insights.', path: '/' },
  { name: 'Products.', path: '/products' },
  { name: 'Orders.', path: '/orders' },

  { name: 'Visitors.', path: '/visitors' },
  { name: 'Subscribers.', path: '/subscribers' },
  { name: 'Components', path: '/components' },
   { name: 'Images.', path: '/images' },

];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false); // For mobile/tablet

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Sidebar for large screens */}
      <div className="hidden lg:flex flex-col  text-black shadow h-screen w-1/5 min-w-[220px] max-w-[260px] p-4">
        <img src={logo} alt="Logo" className="h-auto mb-6" />
        <nav className="flex flex-col gap-4 text-lg">
          {navLinks.map((link) => (
            <NavLink key={link.name} name={link.name} path={link.path} />
          ))}
        </nav>
      </div>

      {/* Hamburger (mobile/tablet) */}
      <div className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded shadow">
        <button onClick={toggleMenu} aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Slide-in menu for mobile/tablet */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-40 z-50">
          <aside className="bg-white w-4/5 h-full p-4 shadow-md z-50">
            <div className="flex items-center justify-between mb-6">
              <img src={logo} alt="Logo" className="h-8" />
              <button onClick={toggleMenu} aria-label="Close menu">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col gap-4 text-lg">
              {navLinks.map((link) => (
                <NavLink key={link.name} name={link.name} path={link.path} />
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
};

export default Header;
