import React from 'react';
import { Eye, Truck, CheckCircle, Clock, XCircle } from 'lucide-react';

const Orders = () => {
  const orders = [
    { id: '#ORD-7829', customer: 'Bavesh R', date: 'Feb 06, 2026', total: '₹1,250', status: 'Pending', items: 2 },
    { id: '#ORD-7828', customer: 'Priya S', date: 'Feb 06, 2026', total: '₹550', status: 'Processing', items: 1 },
    { id: '#ORD-7827', customer: 'Rahul K', date: 'Feb 05, 2026', total: '₹2,400', status: 'Delivered', items: 4 },
    { id: '#ORD-7826', customer: 'Sneha M', date: 'Feb 05, 2026', total: '₹850', status: 'Cancelled', items: 1 },
    { id: '#ORD-7825', customer: 'Arun V', date: 'Feb 04, 2026', total: '₹1,100', status: 'Delivered', items: 2 },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Pending': return 'bg-orange-100 text-orange-600';
      case 'Processing': return 'bg-blue-100 text-blue-600';
      case 'Delivered': return 'bg-green-100 text-green-600';
      case 'Cancelled': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Orders</h1>
          <p className="text-gray-500">Manage and track customer orders</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b">
              <tr>
                <th className="p-6">Order ID</th>
                <th className="p-6">Customer</th>
                <th className="p-6">Date</th>
                <th className="p-6">Items</th>
                <th className="p-6">Total</th>
                <th className="p-6">Status</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-6 font-medium text-primary">{order.id}</td>
                  <td className="p-6 text-gray-800">{order.customer}</td>
                  <td className="p-6 text-gray-600">{order.date}</td>
                  <td className="p-6 text-gray-600">{order.items} items</td>
                  <td className="p-6 text-gray-800 font-bold">{order.total}</td>
                  <td className="p-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <button className="p-2 text-gray-500 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
