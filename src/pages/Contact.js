import React from 'react';
// import images
import WomanImg from '../img/contact/woman.png';
// import motion
import { motion } from 'framer-motion';
// import transition
import { transition1 } from '../transitions';

const Contact = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transition1}
      className='section bg-white relative'
    >
      <div className='container mx-auto h-full'>
        <div className='flex flex-col lg:flex-row h-full items-center justify-start pt-36 gap-x-8 text-center lg:text-left relative'>
          {/* bg */}
          <div className='hidden lg:flex bg-[#eef7f9] absolute bottom-0 left-0 right-0 top-72 -z-10 rounded-lg'></div>

          {/* text & form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={transition1}
            className='lg:flex-1 lg:pt-32 px-4'
          >
            <h1 className='h1 mb-6'>Contact me</h1>
            <p className='mb-12 text-gray-700'>I would love to get suggestions from you.</p>

            {/* form */}
            <form className='flex flex-col gap-y-6'>
              <div className='flex flex-col sm:flex-row gap-x-6 gap-y-4'>
                <input
                  className='outline-none border-b border-b-primary h-[60px] bg-transparent font-secondary w-full pl-3 placeholder:text-[#757879] focus:border-b-secondary transition'
                  type='text'
                  placeholder='Your name'
                  required
                />
                <input
                  className='outline-none border-b border-b-primary h-[60px] bg-transparent font-secondary w-full pl-3 placeholder:text-[#757879] focus:border-b-secondary transition'
                  type='email'
                  placeholder='Your email address'
                  required
                />
              </div>
              <textarea
                className='outline-none border-b border-b-primary h-32 bg-transparent font-secondary w-full pl-3 pt-3 placeholder:text-[#757879] resize-none focus:border-b-secondary transition'
                placeholder='Your message'
                required
              />
              <button
                type='submit'
                className='btn mb-[30px] mx-auto lg:mx-0 self-start hover:bg-secondary transition'
              >
                Send it
              </button>
            </form>
          </motion.div>

          {/* image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={transition1}
            className='lg:flex-1 mt-10 lg:mt-0'
          >
            <img src={WomanImg} alt='Contact' className='mx-auto max-w-full max-h-[480px] object-contain' />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
