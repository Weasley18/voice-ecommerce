'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Users, Star, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function CategoriesPage() {
  const categories = [
    {
      id: 'yoga',
      title: 'Yoga',
      description: 'Find everything you need for your yoga practice, from mats and blocks to meditation accessories.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
      href: '/products/yoga',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      productCount: 4,
      popularItems: ['Yoga Mats', 'Blocks', 'Straps', 'Meditation Cushions'],
      averageRating: 4.7,
      priceRange: '$15 - $90'
    },
    {
      id: 'running',
      title: 'Running',
      description: 'Gear up for your runs with premium shoes, apparel, and accessories designed for performance.',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
      href: '/products/running',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      productCount: 5,
      popularItems: ['Running Shoes', 'Athletic Wear', 'GPS Watches', 'Hydration'],
      averageRating: 4.6,
      priceRange: '$30 - $300'
    },
    {
      id: 'gym',
      title: 'Gym',
      description: 'Build strength and muscle with our selection of weights, equipment, and fitness accessories.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
      href: '/products/gym',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      productCount: 6,
      popularItems: ['Dumbbells', 'Resistance Bands', 'Gloves', 'Foam Rollers'],
      averageRating: 4.5,
      priceRange: '$13 - $450'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Shop by Category
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our comprehensive collection of fitness equipment and accessories. 
              Use voice commands like &ldquo;Show me yoga products&rdquo; or &ldquo;Browse running gear&rdquo; to navigate.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Card key={category.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                {/* Image Section */}
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-70`} />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-gray-900">
                      {category.productCount} Products
                    </Badge>
                  </div>
                  <div className="absolute inset-0 flex items-end p-6">
                    <div className="text-white">
                      <h2 className="text-3xl font-bold mb-2">{category.title}</h2>
                      <p className="text-white/90">{category.description}</p>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <CardContent className="p-6 space-y-6">
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className={`${category.bgColor} p-3 rounded-lg text-center`}>
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Star className={`h-4 w-4 ${category.textColor}`} />
                        <span className={`font-semibold ${category.textColor}`}>
                          {category.averageRating}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">Avg Rating</p>
                    </div>
                    <div className={`${category.bgColor} p-3 rounded-lg text-center`}>
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Package className={`h-4 w-4 ${category.textColor}`} />
                        <span className={`font-semibold ${category.textColor}`}>
                          {category.priceRange}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">Price Range</p>
                    </div>
                  </div>

                  {/* Popular Items */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Popular Items
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {category.popularItems.map((item) => (
                        <Badge key={item} variant="outline" className="text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button asChild className="w-full" size="lg">
                    <Link href={category.href}>
                      Browse {category.title}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Voice Commands Help */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Try These Voice Commands
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                command: "&ldquo;Show me yoga products&rdquo;",
                description: "Navigate to yoga category"
              },
              {
                command: "&ldquo;Browse running gear&rdquo;",
                description: "Explore running products"
              },
              {
                command: "&ldquo;Go to gym equipment&rdquo;",
                description: "View gym category"
              }
            ].map((example, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="text-center space-y-3">
                  <div className="text-lg font-medium text-blue-600">
                    {example.command}
                  </div>
                  <p className="text-sm text-gray-600">{example.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-8 text-gray-600">
            Click the voice button in the header or say any of these commands to get started!
          </p>
        </div>
      </section>
    </div>
  );
}