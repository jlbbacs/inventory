import React from "react";
import Sidebar from "../component/sidebar";
import { prisma } from "@/lib/prisma";
import getCurrentUser from "@/lib/auth";
import { TrendingUp, Package, AlertTriangle, DollarSign, Clock } from "lucide-react";

export default async function DashBoardPage() {
  const user = await getCurrentUser();
  const userId = user.id;

  // Data logic remains same...
  const totalProducts = await prisma.product.count({ where: { userId } });
  const lowStocksCount = await prisma.product.count({ where: { userId, quantity: { lt: 5 } } });
  const recentProducts = await prisma.product.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 5,
  });
  const allProducts = await prisma.product.findMany({
    where: { userId },
    select: { price: true, quantity: true },
  });
  const totalValue = allProducts.reduce((sum, p) => sum + Number(p.price) * p.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      <Sidebar currentPath="/dashboard" />
      
      {/* MAIN CONTENT */}
      {/* lg:ml-64 ensures space for the fixed sidebar on desktop */}
      <main className="flex-1 lg:ml-64 p-4 sm:p-6 md:p-8 lg:p-10 transition-all">
        <div className="max-w-7xl mx-auto pt-16 lg:pt-0"> {/* pt-16 for mobile header space */}
          
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
              Inventory Overview
            </h1>
            <p className="text-slate-500 mt-1 text-sm md:text-base">
              Welcome back, {user.name}.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
            <StatCard 
              title="Total Products" 
              value={totalProducts} 
              icon={<Package className="text-blue-600" />} 
              trend={`+${totalProducts} items`}
            />
            <StatCard 
              title="Total Value" 
              value={`$${totalValue.toLocaleString()}`} 
              icon={<DollarSign className="text-green-600" />} 
              trend="Current Assets"
            />
            <StatCard 
              title="Low Stock" 
              value={lowStocksCount} 
              icon={<AlertTriangle className="text-amber-600" />} 
              trend="Requires attention"
              warning={lowStocksCount > 0}
            />
          </div>

          {/* Bottom Grid: Table & Insights */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Recent Activity Table */}
            <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-5 border-b border-slate-100 flex justify-between items-center">
                <h2 className="font-semibold text-slate-800">Recent Products</h2>
                <button className="text-xs font-bold text-purple-600 hover:text-purple-700">VIEW ALL</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[500px]">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                      <th className="px-6 py-4 font-bold">Product</th>
                      <th className="px-6 py-4 font-bold">Price</th>
                      <th className="px-6 py-4 font-bold">Stock Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-slate-700">{product.name}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">${Number(product.price).toFixed(2)}</td>
                        <td className="px-6 py-4">
                           <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                             product.quantity < 5 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                           }`}>
                             {product.quantity} in stock
                           </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Insights Card */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-fit">
              <h2 className="font-semibold text-slate-800 mb-6">Quick Insights</h2>
              <div className="space-y-4">
                 <div className="flex items-start p-4 bg-blue-50/50 rounded-xl border border-blue-100">
                    <TrendingUp className="w-5 h-5 text-blue-600 mr-3 shrink-0" />
                    <p className="text-sm text-blue-900 leading-relaxed">
                      Inventory grew by <span className="font-bold">{totalProducts}</span> items this month.
                    </p>
                 </div>
                 <div className="flex items-start p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <Clock className="w-5 h-5 text-slate-500 mr-3 shrink-0" />
                    <div>
                      <p className="text-sm text-slate-900 font-medium">Last system sync</p>
                      <p className="text-xs text-slate-500">2 minutes ago</p>
                    </div>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

// Reusable StatCard Component
function StatCard({ title, value, icon, trend, warning = false }: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-xl ${warning ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-600'}`}>
          {icon}
        </div>
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-0.5">{value}</h3>
          <p className={`text-[11px] mt-1 font-medium ${warning ? 'text-red-500' : 'text-slate-400'}`}>
            {trend}
          </p>
        </div>
      </div>
    </div>
  );
}