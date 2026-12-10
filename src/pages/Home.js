import React from 'react';
import WomanImg from '../img/home/woman.png';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { transition1 } from '../transitions';

const Home = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transition1}
      // pt-28 / pt-32 memberi jarak aman dari navbar atas
      className='min-h-screen flex items-center pt-28 lg:pt-32 pb-10 overflow-hidden bg-white'
    >
      {/* Container Grid: 1 kolom di HP, 2 kolom di Laptop */}
      <div className='container mx-auto px-4 lg:px-0 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center'>
        
        {/* ==========================================
            KIRI: TEKS
        ========================================== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={transition1}
          className='flex flex-col justify-center items-center lg:items-start text-center lg:text-left z-20'
        >
          <h1 className='h1 lg:text-[85px] xl:text-[100px]'>
            photographer <br /> & videographer
          </h1>
          <p className='text-[26px] lg:text-[32px] font-primary mb-6 lg:mb-8'>
            Jakarta, Indonesia
          </p>
          <Link to={'/contact'} className='btn mb-[30px] lg:mb-0'>
            hire me
          </Link>
        </motion.div>

        {/* ==========================================
            KANAN: GAMBAR
        ========================================== */}
        <div className='w-full flex justify-center lg:justify-end relative z-10'>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={transition1}
            className='relative flex justify-center lg:justify-end'
          >
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={transition1}
              src={WomanImg} 
              alt='Photographer'
              // Batasi tinggi gambar maksimal 70vh (70% layar) agar teks tidak tertarik ke bawah
              className='max-h-[50vh] lg:max-h-[75vh] w-auto object-contain object-bottom'
            />
          </motion.div>
        </div>

      </div>
    </motion.section>
  );
};

export default Home;