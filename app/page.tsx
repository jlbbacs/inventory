import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    /**
     * THE FIX: 
     * 1. h-screen: Forces the div to be exactly the height of the viewport.
     * 2. w-screen: Forces full width.
     * 3. grid + place-items-center: The most reliable way to center on both X and Y.
     */
    <div className="h-screen w-screen grid place-items-center bg-gradient-to-br from-purple-50 via-white to-purple-100 relative overflow-hidden">
      
      {/* Decorative Background Blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-200/50 rounded-full blur-3xl -z-10 opacity-60" />

      {/* Hero Section Container */}
      <main className="z-10 w-full max-w-4xl px-4">
        <div className="text-center">
          
          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
            Smart Inventory for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
              Growing Businesses
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Streamline inventory tracking with our powerful, easy-to-use system. 
            Track products and monitor stock levels in real-time.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/sign-in"
              className="px-8 py-4 bg-purple-600 text-white rounded-xl font-semibold text-lg shadow-lg shadow-purple-500/30 hover:bg-purple-700 hover:scale-105 transition-all duration-200 w-full sm:w-auto text-center"
            >
              Get Started Free
            </Link>

            <Link
              href="#"
              className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl font-semibold text-lg hover:border-purple-300 hover:text-purple-600 hover:shadow-md transition-all duration-200 w-full sm:w-auto text-center"
            >
              View Demo
            </Link>
          </div>
        </div>
      </main>

      {/* Footer - Positioned absolute so it doesn't push the "Center" upwards */}
      <footer className="absolute bottom-8 w-full text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Inventory App. All rights reserved.
      </footer>
    </div>
  );
}