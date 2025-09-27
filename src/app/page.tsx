'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Mic, ShoppingBag, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="absolute inset-0 bg-grid-black/[0.02] bg-[size:60px_60px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="text-blue-600 border-blue-200">
                  <Sparkles className="h-3 w-3 mr-1" />
                  AI-Powered Shopping
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Shop with Your
                  <span className="text-blue-600 block">Voice</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Experience the future of e-commerce. Browse, filter, and purchase fitness products using natural voice commands. No typing, no clicking – just speak.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-lg px-8">
                  <Link href="/categories">
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Start Shopping
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8">
                  <Mic className="mr-2 h-5 w-5" />
                  Try Voice Demo
                </Button>
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Voice Recognition
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  AI-Powered
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  Natural Language
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-3xl transform rotate-6"></div>
                <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl transform -rotate-6">
                  <div className="p-8 h-full flex flex-col justify-center items-center text-center">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                      <Mic className="h-10 w-10 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Say It, Get It
                    </h3>
                    <p className="text-gray-600">
                      &ldquo;Show me yoga mats under $50 in purple&rdquo;
                    </p>
                    <div className="mt-6 w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Fitness Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our curated collection of fitness equipment for every workout style
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Yoga',
                description: 'Mats, blocks, straps, and meditation accessories for your yoga practice',
                image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
                href: '/products/yoga',
                color: 'from-purple-500 to-pink-500'
              },
              {
                title: 'Running',
                description: 'Shoes, apparel, and accessories for runners of all levels',
                image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
                href: '/products/running',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                title: 'Gym',
                description: 'Weights, equipment, and gear for strength training and fitness',
                image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
                href: '/products/gym',
                color: 'from-green-500 to-emerald-500'
              }
            ].map((category) => (
              <Card key={category.title} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60`} />
                  <div className="absolute inset-0 flex items-end p-6">
                    <div className="text-white">
                      <h3 className="text-2xl font-bold mb-2">{category.title}</h3>
                      <p className="text-white/90 text-sm">{category.description}</p>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <Button asChild className="w-full">
                    <Link href={category.href}>
                      Shop {category.title}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Voice Shopping Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience seamless shopping with our advanced voice recognition technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Mic,
                title: 'Natural Voice Commands',
                description: 'Speak naturally - no need to learn specific commands'
              },
              {
                icon: ArrowRight,
                title: 'Smart Navigation',
                description: 'Navigate through categories and products effortlessly'
              },
              {
                icon: ShoppingBag,
                title: 'Voice Checkout',
                description: 'Complete your purchase using voice commands'
              },
              {
                icon: Sparkles,
                title: 'AI Understanding',
                description: 'Powered by advanced AI for accurate interpretation'
              }
            ].map((feature, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Start Voice Shopping?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of users who are already shopping with their voice. It&apos;s faster, easier, and more natural.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8">
              <Link href="/categories">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Browse Categories
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white hover:text-blue-600">
              <Link href="/products/yoga">
                Start with Yoga
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
