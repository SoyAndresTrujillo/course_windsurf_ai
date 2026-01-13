'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  
  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === path;
    }
    return pathname?.startsWith(path);
  };
  
  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-gray-900">
            MyPortfolio
          </div>
          <div className="flex gap-6">
            <Link 
              href="/" 
              className={`transition-colors ${
                isActive('/') 
                  ? 'text-blue-600 font-semibold' 
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className={`transition-colors ${
                isActive('/about') 
                  ? 'text-blue-600 font-semibold' 
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              About
            </Link>
            <Link 
              href="/blog" 
              className={`transition-colors ${
                isActive('/blog') 
                  ? 'text-blue-600 font-semibold' 
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Blog
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
