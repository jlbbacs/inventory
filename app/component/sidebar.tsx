"use client";
import React, { useState } from "react";
import { ChartGantt, CirclePile, Settings, Plus, Menu, X } from "lucide-react";
import Link from "next/link";
import { UserButton } from "@stackframe/stack";

export default function Sidebar({
  currentPath = "/dashboard",
}: {
  currentPath: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: ChartGantt },
    { name: "Inventory", href: "/inventory", icon: CirclePile },
    { name: "Add Products", href: "/add-product", icon: Plus },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <>
      {/* 1. MOBILE TOP NAV */}
      <div className="lg:hidden w-full bg-gray-900 text-white px-6 h-20 flex justify-between items-center fixed top-0 left-0 z-50 shadow-md">
        <div className="flex items-center space-x-3">
          <ChartGantt className="w-8 h-8 text-purple-400" />
          <span className="font-bold text-lg tracking-tight">
            Inventory App
          </span>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mt-1 p-3 bg-gray-800 hover:bg-gray-700 rounded-xl transition-colors focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

     {/* 2. SIDEBAR DRAWER */}
<div className={`
  fixed inset-y-0 left-0 z-40 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out
  ${isOpen ? "translate-x-0" : "-translate-x-full"} 
  lg:translate-x-0 lg:static lg:inset-0
`}>
  {/* Added pt-24 here to push the links down below the mobile header */}
  <div className="h-full flex flex-col p-6 pt-24 lg:pt-6">
    
    <div className="hidden lg:flex items-center space-x-2 mb-8">
      <ChartGantt className="w-7 h-7 text-purple-400" />
      <span className="text-xl font-bold">Inventory App</span>
    </div>

    <nav className="flex-1 space-y-2">
      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 px-3">
        Main Menu
      </p>
      {navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={() => setIsOpen(false)}
          className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
            currentPath === item.href 
              ? "bg-purple-600 text-white" 
              : "hover:bg-gray-800 text-gray-400"
          }`}
        >
          <item.icon className="w-5 h-5" />
          <span className="text-sm font-medium">{item.name}</span>
        </Link>
      ))}
    </nav>

    <div className="pt-6 border-t border-gray-800">
      <UserButton showUserInfo />
    </div>
  </div>
</div>

      {/* 3. DARK OVERLAY */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
