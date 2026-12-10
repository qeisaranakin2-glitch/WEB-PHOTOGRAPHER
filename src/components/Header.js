import React from 'react';
import { Link, NavLink } from 'react-router-dom'; // Gunakan NavLink untuk active state
import Socials from './Socials';
import Logo from '../img/header/logo.svg';
import MobileNav from './MobileNav';

const Header = () => {
  // Path diseragamkan pakai huruf kecil semua (standar React Router)
  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    // Tinggi navbar dikurangi (h-20 di HP, h-24 di laptop)
    // Ditambahkan backdrop-blur agar terlihat modern saat di-scroll
    <header className='bg-white/90 backdrop-blur-md fixed w-full px-6 lg:px-24 z-50 h-20 lg:h-24 flex items-center shadow-sm border-b border-gray-100'>
      
      {/* Paksa flex-row agar sejajar kiri-kanan di semua device */}
      <div className='flex flex-row items-center justify-between w-full'>

        {/* Logo */}
        <Link to='/' className='max-w-[140px] lg:max-w-[180px]'>
          <img 
            src={Logo} 
            alt='Logo' 
            className='transition-transform duration-300 ease-in-out hover:scale-105' 
          />
        </Link>

        {/* Desktop Nav */}
        <nav className='hidden xl:flex gap-x-10 items-center'>
          {navItems.map((item, idx) => (
            <NavLink
              key={idx}
              to={item.path}
              className={({ isActive }) => 
                `relative group text-[15px] font-medium transition-colors duration-300 ${
                  isActive ? 'text-black' : 'text-gray-500 hover:text-black'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {/* Garis bawah otomatis penuh jika sedang aktif, atau muncul saat di-hover */}
                  <span 
                    className={`absolute left-0 -bottom-1 h-[2px] bg-black transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  ></span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Side (Socials & Mobile Nav) */}
        <div className='flex items-center gap-x-6'>
          <Socials />
          <MobileNav />
        </div>

      </div>
    </header>
  );
};

export default Header;