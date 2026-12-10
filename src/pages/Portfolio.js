import React from 'react';
import Image1 from '../img/portfolio/1.png';
import Image2 from '../img/portfolio/2.png';
import Image3 from '../img/portfolio/3.png';
import Image4 from '../img/portfolio/4.png';
import Image5 from '../img/portfolio/5.png';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { transition1 } from '../transitions';

const Portfolio = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transition1}
      // HAPUS class 'section' dan 'overflow-hidden'
      // Gunakan min-h-screen agar halaman bisa memanjang ke bawah
      className='min-h-screen pt-32 lg:pt-40 pb-24 bg-white'
    >
      <div className='container mx-auto px-4 lg:px-0'>
        
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start'>
          
          {/* KIRI: TEKS (Sticky) */}
          <motion.div
            initial={{ opacity: 0, x: '-50%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-50%' }}
            transition={transition1}
            className='lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left lg:sticky lg:top-32'
          >
            <h1 className='h1 mb-6'>Portfolio</h1>
            <p className='mb-8 max-w-md text-gray-600 leading-relaxed'>
              <span className='font-bold text-black block mb-4'>this is all my project</span>
              From capturing the quiet beauty of the night sky to the energy of everyday street life,  
              my work tells stories through light, timing, and emotion.  
              Each photo is a piece of the world as I see it — raw, real, and always meaningful.
            </p>
            <Link to={'/contact'} className='btn hover:bg-primary-hover transition'>
              Hire me
            </Link>
          </motion.div>

          {/* KANAN: GAMBAR */}
          <div className='lg:col-span-7'>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
              {[Image1, Image2, Image3, Image4, Image5].map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index, duration: 0.5, ...transition1 }}
                  className={`w-full bg-accent overflow-hidden rounded-lg shadow-sm cursor-pointer ${
                    index === 4 ? 'sm:col-span-2' : ''
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  <img
                    src={image}
                    alt={`Portfolio ${index + 1}`}
                    // object-cover menjaga proporsi gambar
                    className='w-full h-[250px] lg:h-[300px] object-cover transition-transform duration-500 hover:scale-110'
                  />
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
};

export default Portfolio;