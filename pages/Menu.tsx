import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { Filter, Search, ShoppingBag } from 'lucide-react';

// Mock Data
const PRODUCTS = [
  { id: '1', name: 'Belgian Chocolate Truffle', price: 550, category: 'Cakes', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', description: 'Rich dark chocolate layers with truffle ganache.' },
  { id: '2', name: 'Red Velvet Supreme', price: 600, category: 'Cakes', image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', description: 'Classic red velvet with cream cheese frosting.' },
  { id: '3', name: 'Blueberry Cheesecake', price: 750, category: 'Cheesecakes', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', description: 'Creamy cheesecake topped with fresh blueberry compote.' },
  { id: '4', name: 'Tiramisu', price: 650, category: 'Desserts', image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', description: 'Classic Italian dessert with coffee-soaked ladyfingers.' },
  { id: '5', name: 'Mango Delight', price: 500, category: 'Cakes', image: 'https://images.unsplash.com/photo-1562772379-08ae7e4a9692?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', description: 'Fresh mango mousse with sponge cake.' },
  { id: '6', name: 'Choco Chip Muffins', price: 120, category: 'Bakery', image: 'https://images.unsplash.com/photo-1554620165-2a2977f6b47c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80', description: 'Soft muffins loaded with chocolate chips.' },
];

const CATEGORIES = ['All', 'Cakes', 'Cheesecakes', 'Desserts', 'Bakery'];

const Menu = () => {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-bakery-cream min-h-screen py-24 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-sans font-bold text-bakery-dark mb-4">Our Menu</h1>
          <p className="text-gray-600">Explore our wide range of premium delights</p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search cakes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="h-64 overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                  {product.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-bakery-dark">{product.name}</h3>
                  <span className="text-primary font-bold text-lg">₹{product.price}</span>
                </div>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2">{product.description}</p>
                <button
                  onClick={() => addToCart({ ...product, quantity: 1 })}
                  className="w-full bg-bakery-cream text-bakery-dark border border-bakery-dark/10 py-3 rounded-xl font-medium hover:bg-primary hover:text-white hover:border-primary transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <ShoppingBag size={18} className="group-hover/btn:scale-110 transition-transform" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
