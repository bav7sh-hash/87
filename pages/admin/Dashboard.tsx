import React from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Users, Settings, LogOut, Package } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Products from './Products';
import Orders from './Orders';
import { useAuth } from '../../context/AuthContext';

const AdminSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  const navItemClass = (path: string) => `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
    isActive(path) 
      ? 'bg-bakery-cream text-primary' 
      : 'text-gray-600 hover:bg-gray-50'
  }`;

  return (
    <aside className="w-64 bg-white border-r h-screen fixed left-0 top-0 flex flex-col z-50">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold text-primary">Cake Square</h2>
        <span className="text-xs text-gray-400 uppercase tracking-widest">Admin Panel</span>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <Link to="/admin" className={navItemClass('/admin')}>
          <LayoutDashboard size={20} /> Dashboard
        </Link>
        <Link to="/admin/products" className={navItemClass('/admin/products')}>
          <Package size={20} /> Products
        </Link>
        <Link to="/admin/orders" className={navItemClass('/admin/orders')}>
          <ShoppingBag size={20} /> Orders
        </Link>
        <Link to="/admin/customers" className={navItemClass('/admin/customers')}>
          <Users size={20} /> Customers
        </Link>
        <Link to="/admin/settings" className={navItemClass('/admin/settings')}>
          <Settings size={20} /> Settings
        </Link>
      </nav>
      <div className="p-4 border-t">
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg font-medium w-full transition-colors">
          <LogOut size={20} /> Logout
        </button>
      </div>
    </aside>
  );
};

const DashboardHome = () => {
  const data = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 2000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 1890 },
    { name: 'Sat', sales: 2390 },
    { name: 'Sun', sales: 3490 },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Sales', value: '₹1,24,500', icon: '💰', color: 'bg-green-100 text-green-600' },
          { label: 'Total Orders', value: '156', icon: '🛍️', color: 'bg-blue-100 text-blue-600' },
          { label: 'Pending Orders', value: '12', icon: '⏳', color: 'bg-orange-100 text-orange-600' },
          { label: 'Customers', value: '1,203', icon: '👥', color: 'bg-purple-100 text-purple-600' },
        ].map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-lg ${stat.color} text-xl`}>{stat.icon}</div>
              <span className="text-sm text-gray-400 font-medium">+12%</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</h3>
            <p className="text-gray-500 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-96">
        <h3 className="text-xl font-bold mb-6 text-gray-800">Sales Overview</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="sales" fill="#8B4513" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex">
      <AdminSidebar />
      <main className="flex-1 ml-64">
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="/products" element={<Products />} />
          <Route path="/orders" element={<Orders />} />
          {/* Add other admin routes */}
        </Routes>
      </main>
    </div>
  );
};

export default AdminDashboard;
