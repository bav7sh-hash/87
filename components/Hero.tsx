import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-[#FDF5E6]">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FDF5E6] via-[#FDF5E6]/90 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80" 
          alt="Premium Cake" 
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 pt-20">
        <div className="max-w-2xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary font-sans font-bold tracking-widest uppercase mb-4 block"
          >
            Premium Bakery
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-sans font-bold text-bakery-dark leading-tight mb-6"
          >
            Experience the <br/>
            <span className="text-primary italic">Taste of Luxury</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg"
          >
            Handcrafted cakes for your special moments. Made with premium ingredients, passion, and artistic flair in the heart of Chennai.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex gap-4"
          >
            <button className="bg-primary text-white px-8 py-3 rounded-full hover:bg-[#5D2906] transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300">
              Order Now
            </button>
            <button className="border-2 border-primary text-primary px-8 py-3 rounded-full hover:bg-primary hover:text-white transition-colors">
              View Menu
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
