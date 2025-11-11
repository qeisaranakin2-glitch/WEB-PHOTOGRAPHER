import React from 'react';
// import components
import Socials from './Socials';
import Logo from '../img/header/logo.svg';
import MobileNav from './MobileNav';

// import Link
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className='bg-white fixed w-full px-[30px] lg:px-[100px] z-30 h-[100px] lg:h-[140px] flex items-center shadow-md'>
      <div className='flex flex-col lg:flex-row lg:items-center w-full justify-between'>

        {/* Logo with smooth hover scale + opacity */}
        <Link to='/' className='max-w-[200px]'>
          <img 
            src={Logo} 
            alt='Logo' 
            className='transition-transform duration-300 ease-in-out hover:scale-110 hover:opacity-90' 
          />
        </Link>

        {/* nav - initially hidden - show on desktop mode */}
        <nav className='hidden xl:flex gap-x-12 font-semibold text-gray-700'>
          {['/', '/About', '/Portfolio', '/Contact'].map((path, idx) => {
            const labels = ['Home', 'About', 'Portfolio', 'Contact'];
            return (
              <Link
                key={idx}
                to={path}
                className='relative group text-[#696c6d] hover:text-primary transition-colors duration-300'
              >
                {labels[idx]}
                {/* underline animation */}
                <span className='absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all group-hover:w-full'></span>
              </Link>
            );
          })}
        </nav>

      </div>

      {/* socials */}
      <Socials />

      {/* mobile nav */}
      <MobileNav />
    </header>
  );
};

export default Header;
