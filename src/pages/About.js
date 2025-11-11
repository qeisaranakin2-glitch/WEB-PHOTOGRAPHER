import React from 'react';
// import images
import WomanImg from '../img/about/woman.png';
// import link
import { Link } from 'react-router-dom';
// import motion
import { motion } from 'framer-motion';
// import transition 
import { transition1 } from '../transitions';

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transition1}
      className='section'
    >
      <div className='container mx-auto h-full relative'>
        {/* text & img wrapper */}
        <div className='flex flex-col lg:flex-row h-full items-center justify-center gap-x-24 text-center lg:text-left lg:pt-16'>
          
          {/* image */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={transition1}
            className='flex-1 max-h-96 lg:max-h-max order-2 lg:order-none overflow-hidden rounded-lg shadow-lg'
          > 
            <motion.img 
              whileHover={{ scale: 1.05, rotate: 2 }} 
              transition={{ duration: 0.5 }}
              src={WomanImg} 
              alt='Dino' 
              className='object-cover w-full h-full'
            />
          </motion.div>

          {/* text */}
          <motion.div
            initial={{ opacity: 0, x: '-50%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-50%' }}
            transition={transition1}
            className='flex-1 pt-36 pb-14 lg:pt-0 lg:w-auto z-10 flex flex-col justify-center items-center lg:items-start'
          >
            <h1 className='h1 mb-6'>About me</h1>
            <p className='mb-12 max-w-sm text-lg leading-relaxed'>
              <span className='font-bold'>Hi, I’m Dino.</span><br />
              A digital marketing specialist with more than 10 years of experience helping businesses dominate their niche. We don’t just run ads — we craft high-converting campaigns that deliver real results.
            </p>
            <Link to={'/portfolio'} className='btn hover:bg-primary-hover transition'>
              View my portfolio
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
