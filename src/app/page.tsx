'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search } from "lucide-react";
import ProductCard from "@/components/product-card";
import { products } from "@/lib/data";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };
  
  const suggestions = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }
    return products
      .filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .slice(0, 5); // Limit to 5 suggestions
  }, [searchQuery]);


  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[70vh] bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-shadow-lg">From Farm to Table, Globally</h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-shadow">Discover unique, value-added products directly from rural entrepreneurs.</p>
          <form onSubmit={handleSearch} className="mt-8 w-full max-w-md">
            <div className="relative">
              <Input
                type="search"
                placeholder="Search for honey, crafts, and more..."
                className="w-full h-12 pl-4 pr-12 rounded-full bg-background/90 text-foreground placeholder:text-muted-foreground focus:bg-background"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoComplete="off"
              />
              <Button type="submit" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-primary hover:bg-primary/90">
                <Search className="h-4 w-4" />
                <span className="sr-only">Search</span>
              </Button>
              {suggestions.length > 0 && (
                <div className="absolute top-full mt-2 w-full rounded-md bg-background border border-border shadow-lg z-10 text-left">
                  <ul>
                    {suggestions.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/products/${product.id}`}
                          className="block w-full px-4 py-2 text-sm text-foreground hover:bg-accent"
                          onClick={() => setSearchQuery('')}
                        >
                          {product.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>

      <section id="mission" className="py-12 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl font-headline font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-muted-foreground">
            We are dedicated to bridging the gap between rural farmers and the global market. AgriConnect empowers local producers by providing them with the tools and platform to showcase their unique, high-quality products to a worldwide audience, fostering economic growth and preserving cultural heritage.
          </p>
        </div>
      </section>

      <section id="products" className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold text-center mb-10">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/#products">
                Explore All Products <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="farmers" className="py-12 md:py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold text-center mb-10">Meet Our Producers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card p-6 rounded-lg text-center shadow-md">
              <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary">
                <AvatarImage src="https://images.unsplash.com/photo-1557053910-d9eadeed1c58?q=80&w=1000&auto=format&fit=crop" />
                <AvatarFallback>BG</AvatarFallback>
              </Avatar>
              <h3 className="font-headline text-xl font-bold">Beekeeper's Gold</h3>
              <p className="text-sm text-muted-foreground mb-2">Sunny Valley, CA</p>
              <p className="text-sm">"Sharing our pure, golden honey with the world has been a dream come true. AgriConnect made it possible."</p>
            </div>
             <div className="bg-card p-6 rounded-lg text-center shadow-md">
              <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary">
                <AvatarImage src="https://images.unsplash.com/photo-1560253802-7c33debeeb80?q=80&w=1000&auto=format&fit=crop" />
                <AvatarFallback>GA</AvatarFallback>
              </Avatar>
              <h3 className="font-headline text-xl font-bold">Green Acres Farm</h3>
              <p className="text-sm text-muted-foreground mb-2">Plainsfield, OR</p>
              <p className="text-sm">"From our family's strawberry fields to your breakfast table, every jar is filled with love and sunshine."</p>
            </div>
             <div className="bg-card p-6 rounded-lg text-center shadow-md">
              <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary">
                <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop" />
                <AvatarFallback>CW</AvatarFallback>
              </Avatar>
              <h3 className="font-headline text-xl font-bold">Coastal Weavers</h3>
              <p className="text-sm text-muted-foreground mb-2">Portside, ME</p>
              <p className="text-sm">"Weaving is our tradition. Thanks to AgriConnect, our art now has a home in places we've only dreamed of."</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-headline font-bold mb-4">Ready to Connect?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">Join our community of conscious consumers and talented artisans. Your next favorite product is just a click away.</p>
            <div className="flex gap-4 justify-center">
                <Button asChild size="lg">
                    <Link href="/#products">Shop Now</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                    <Link href="/register">Become a Seller</Link>
                </Button>
            </div>
        </div>
      </section>

      <footer className="w-full py-6 mt-12 bg-secondary text-secondary-foreground">
        <div className="container mx-auto text-center">
            <p>&copy; 2024 AgriConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
