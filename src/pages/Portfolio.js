import React from 'react';
// import images
import Image1 from '../img/portfolio/1.png';
import Image2 from '../img/portfolio/2.png';
import Image3 from '../img/portfolio/3.png';
import Image4 from '../img/portfolio/4.png';
import Image5 from '../img/portfolio/5.png';
// import Link
import { Link } from 'react-router-dom';
// import motion
import { motion } from 'framer-motion';
// import transition
import { transition1 } from '../transitions';

const Portfolio = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transition1}
      className='section'
    >
      <div className='container mx-auto h-full relative'>
        <div className='flex flex-col lg:flex-row h-full items-center justify-start gap-x-24 text-center lg:text-left pt-24 lg:pt-36 pb-8'>

          {/* text */}
          <motion.div
            initial={{ opacity: 0, x: '-50%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-50%' }}
            transition={transition1}
            className='flex flex-col lg:items-start mb-12 lg:mb-0 max-w-md'
          >
            <h1 className='h1'>Portfolio</h1>
            <p className='mb-6 max-w-sm'>
              <span className='font-bold'>this is all my project</span>
              <br /><br />
              From capturing the quiet beauty of the night sky to the energy of everyday street life,  
              my work tells stories through light, timing, and emotion.  
              Each photo is a piece of the world as I see it — raw, real, and always meaningful.
            </p>
            <Link to={'/contact'} className='btn mx-auto lg:mx-0 hover:bg-primary-hover transition'>
              Hire me
            </Link>
          </motion.div>

          {/* images grid */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
            {[Image1, Image2, Image3, Image4, Image5].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index, duration: 0.5, ...transition1 }}
                className='w-full max-w-[320px] h-[220px] bg-accent overflow-hidden mx-auto rounded-lg shadow-md cursor-pointer'
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={image}
                  alt={`Portfolio ${index + 1}`}
                  className='w-full h-full object-cover transition-transform duration-500'
                />
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </motion.section>
  );
};

export default Portfolio;
