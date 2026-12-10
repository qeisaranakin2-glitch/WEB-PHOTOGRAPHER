import React from 'react';
//import icons

import {
  ImInstagram,
  ImTwitter,
} from 'react-icons/im';

import { SiTiktok } from 'react-icons/si';

const Socials = () => {
  return <div className='hidden xl:flex ml-24'>
    <ul className='flex gap-x-4'>
      <li>
        <a href="https://www.instagram.com/dino_earl/" target='_blank' rel="noreferrer">
          <ImInstagram />
        </a>
      </li>
      <li>
        <a href="https://www.tiktok.com/@ooonidinooo?lang=id-ID" target='_blank' rel="noreferrer">
          <SiTiktok  />
        </a>
      </li>
      <li>
        {/* Catatan: Link ini masih ke Instagram, tapi ikonnya Twitter. Ganti URL-nya jika kamu punya akun Twitter */}
        <a href="https://www.instagram.com/dino_earl/" target='_blank' rel="noreferrer">
          <ImTwitter />
        </a>
      </li>
    </ul>
  </div>;
};

export default Socials;