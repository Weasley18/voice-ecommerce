'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { ShoppingCart, Menu, Home, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { VoiceIndicator } from '@/components/voice/VoiceIndicator';
import { useVoiceListener } from '@/hooks/use-voice-listener';
import { useCartStore, useFilterStore } from '@/store';
import { VoiceCommand } from '@/types';
import { toast } from 'sonner';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { getItemCount } = useCartStore();
  const { updateFilters } = useFilterStore();
  const itemCount = getItemCount();

  const handleVoiceCommand = (command: VoiceCommand) => {
    console.log('Voice command received:', command);
    
    switch (command.intent) {
      case 'navigation':
        if (command.action === 'go_to_page') {
          const page = command.entities.page as string;
          let route = '/';
          
          switch (page) {
            case 'home':
              route = '/';
              break;
            case 'categories':
              route = '/categories';
              break;
            case 'yoga':
              route = '/products/yoga';
              break;
            case 'running':
              route = '/products/running';
              break;
            case 'gym':
              route = '/products/gym';
              break;
            case 'cart':
              route = '/cart';
              break;
            case 'payment':
              route = '/payment';
              break;
          }
          
          router.push(route);
          toast.success(`Navigating to ${page}`);
        }
        break;
        
      case 'filter':
        if (command.action === 'add_filter') {
          const filterType = command.entities.filter_type as string;
          const filterValue = command.entities.filter_value as string;
          
          if (filterType === 'color') {
            updateFilters({ 
              colors: [filterValue.toLowerCase()] 
            });
            toast.success(`Filtering by ${filterValue} color`);
          } else if (filterType === 'size') {
            updateFilters({ 
              sizes: [filterValue.toUpperCase()] 
            });
            toast.success(`Filtering by size ${filterValue}`);
          } else if (filterType === 'brand') {
            updateFilters({ 
              brands: [filterValue] 
            });
            toast.success(`Filtering by ${filterValue} brand`);
          }
        } else if (command.action === 'clear_filters') {
          updateFilters({
            colors: [],
            sizes: [],
            brands: [],
            priceRange: [0, 1000]
          });
          toast.success('Filters cleared');
        }
        break;
        
      default:
        toast.info(`Command received: ${command.action}`);
    }
  };

  const { toggleListening } = useVoiceListener({
    onCommand: handleVoiceCommand,
    currentPage: pathname,
    context: { itemCount }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">VE</span>
              </div>
              <span className="font-bold text-xl text-gray-900">
                Voice E-Commerce
              </span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link
                href="/"
                className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-blue-600 ${
                  pathname === '/' ? 'text-blue-600' : 'text-gray-700'
                }`}
              >
                <Home className="h-4 w-4" />
                Home
              </Link>
              <Link
                href="/categories"
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  pathname === '/categories' ? 'text-blue-600' : 'text-gray-700'
                }`}
              >
                Categories
              </Link>
              <Link
                href="/products/yoga"
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  pathname === '/products/yoga' ? 'text-blue-600' : 'text-gray-700'
                }`}
              >
                Yoga
              </Link>
              <Link
                href="/products/running"
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  pathname === '/products/running' ? 'text-blue-600' : 'text-gray-700'
                }`}
              >
                Running
              </Link>
              <Link
                href="/products/gym"
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                  pathname === '/products/gym' ? 'text-blue-600' : 'text-gray-700'
                }`}
              >
                Gym
              </Link>
            </nav>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              {/* Voice Indicator */}
              <VoiceIndicator onToggleListening={toggleListening} />

              {/* Cart */}
              <Button variant="ghost" asChild className="relative">
                <Link href="/cart">
                  <ShoppingCart className="h-5 w-5" />
                  {itemCount > 0 && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 text-xs"
                    >
                      {itemCount > 99 ? '99+' : itemCount}
                    </Badge>
                  )}
                </Link>
              </Button>

              {/* User */}
              <Button variant="ghost" size="sm">
                <User className="h-4 w-4" />
              </Button>

              {/* Mobile menu */}
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Voice E-Commerce</h3>
              <p className="text-sm text-gray-600">
                Your voice-controlled fitness shopping experience. Shop with ease using natural voice commands.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-4">Categories</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link href="/products/yoga" className="hover:text-blue-600">Yoga</Link></li>
                <li><Link href="/products/running" className="hover:text-blue-600">Running</Link></li>
                <li><Link href="/products/gym" className="hover:text-blue-600">Gym</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Help Center</a></li>
                <li><a href="#" className="hover:text-blue-600">Voice Commands</a></li>
                <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-4">Voice Commands</h4>
              <ul className="space-y-1 text-xs text-gray-600">
                <li>&ldquo;Go to cart&rdquo;</li>
                <li>&ldquo;Show yoga products&rdquo;</li>
                <li>&ldquo;Filter by red color&rdquo;</li>
                <li>&ldquo;Add to cart&rdquo;</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2025 Voice E-Commerce. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}