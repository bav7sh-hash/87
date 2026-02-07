import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';

const Home = () => {
  return (
    <div className="bg-bakery-cream min-h-screen">
      <Hero />
      
      {/* Featured Section Placeholder */}
      <section className="py-20 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-sans font-bold text-bakery-dark mb-4">Our Signature Creations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Discover our most loved cakes, baked fresh daily with the finest ingredients.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Placeholders for Product Cards */}
            {[1, 2, 3].map((item) => (
                <div key={item} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group">
                    <div className="h-64 overflow-hidden">
                        <img 
                            src={`https://images.unsplash.com/photo-1588195538326-c5f1f9f4a682?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80`} 
                            alt="Cake" 
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-bold text-bakery-dark">Belgian Chocolate Truffle</h3>
                            <span className="text-primary font-bold">₹550</span>
                        </div>
                        <p className="text-gray-500 text-sm mb-4">Rich dark chocolate layers with truffle ganache.</p>
                        <button className="w-full border border-primary text-primary py-2 rounded-lg hover:bg-primary hover:text-white transition-colors">
                            Add to Cart
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
