import Layout from "@/components/Layout";
import { trpc } from "@/lib/trpc";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ShoppingBag, Package, Truck, Globe } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: featuredProducts, isLoading } = trpc.products.list.useQuery({
    featured: true,
  });

  return (
    <Layout>
      {/* Hero Section with USA Building Background and Diagonal Laser Design */}
      <div className="relative min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/hero-usa-building.jpg)' }}
        >
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        </div>

        {/* Diagonal Laser Effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full">
            {/* Animated diagonal laser lines */}
            <div className="absolute top-[20%] left-[-10%] w-[120%] h-[3px] bg-gradient-to-r from-transparent via-blue-500/60 to-transparent rotate-[15deg] animate-pulse"></div>
            <div className="absolute top-[40%] left-[-10%] w-[120%] h-[2px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent rotate-[15deg] animate-pulse delay-150"></div>
            <div className="absolute top-[60%] left-[-10%] w-[120%] h-[3px] bg-gradient-to-r from-transparent via-blue-600/50 to-transparent rotate-[15deg] animate-pulse delay-300"></div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 py-20">
          <div className="max-w-3xl">
            {/* Company Branding */}
            <div className="mb-4">
              <div className="text-blue-400 text-sm font-bold tracking-widest mb-2 flex items-center gap-2">
                <div className="h-px w-8 bg-blue-400"></div>
                DIVALASER SOFTWARE SOLUTIONS
              </div>
            </div>
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-600/90 text-white px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <Globe className="h-4 w-4" />
              <span className="text-sm font-semibold">Shop from USA to Congo</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Shop Premium USA Products
              <span className="block text-blue-400 mt-2">Delivered to Congo</span>
            </h1>

            {/* Subheading */}
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Access authentic American brands and products with secure international shipping. 
              From electronics to fashion, bring the best of USA shopping directly to your doorstep in Congo.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
                <Link href="/products">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Start Shopping
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 px-8 py-6 text-lg">
                <Link href="/products">
                  View All Products
                </Link>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20">
              <div className="text-center">
                <Package className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                <p className="text-white font-semibold">Authentic Products</p>
                <p className="text-gray-300 text-sm">100% Original USA Brands</p>
              </div>
              <div className="text-center">
                <Truck className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                <p className="text-white font-semibold">Fast Shipping</p>
                <p className="text-gray-300 text-sm">Direct to Congo</p>
              </div>
              <div className="text-center">
                <Globe className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                <p className="text-white font-semibold">Secure Payment</p>
                <p className="text-gray-300 text-sm">Protected Transactions</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">Featured Products</h2>
              <p className="text-gray-600 text-lg">Popular items shipped from USA</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/products">View All</Link>
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <Card key={i}>
                  <Skeleton className="h-64 w-full" />
                  <CardContent className="p-4">
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.imageUrl || "https://via.placeholder.com/400x400"}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      USA
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-1">{product.name}</h3>
                    <p className="text-2xl font-bold text-blue-600 mb-4">
                      ${(product.price / 100).toFixed(2)}
                    </p>
                    <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                      <Link href={`/product/${product.slug}`}>View Details</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <ShoppingBag className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No featured products available yet</h3>
              <p className="text-gray-600 mb-6">Check out our full catalog</p>
              <Button asChild>
                <Link href="/products">Browse All Products</Link>
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Why Shop With Us Section */}
      <div className="bg-white py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Shop USA Products in Congo?</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We make international shopping simple, secure, and affordable for customers in Congo
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
              <p className="text-gray-600">
                Access authentic American brands and products you can trust. Every item is sourced directly from USA retailers.
              </p>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Reliable Delivery</h3>
              <p className="text-gray-600">
                Fast and secure international shipping to Congo. Track your order every step of the way from USA to your door.
              </p>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Easy Shopping</h3>
              <p className="text-gray-600">
                Browse thousands of products, secure checkout, and customer support in French. Shopping from USA has never been easier.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
