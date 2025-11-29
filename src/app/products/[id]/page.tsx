'use client';

import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Star, ShoppingCart, MessageSquare } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser } from '@/firebase';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { user } = useUser();
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    if (!user) {
      router.push('/login?redirect=/products/' + product.id);
    } else {
      // Logic to add to cart
      console.log('Added to cart');
    }
  };

  return (
    <div className="container mx-auto max-w-5xl py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="w-full">
           <Image
            src={product.image.imageUrl}
            alt={product.name}
            width={800}
            height={600}
            className="w-full rounded-lg object-cover shadow-lg"
            data-ai-hint={product.image.imageHint}
          />
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-4xl font-headline font-bold">{product.name}</h1>
            <p className="text-lg text-muted-foreground mt-1">
              by <span className="font-semibold text-foreground">{product.farmer.name}</span> from {product.farmer.location}
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-accent fill-accent' : 'text-muted-foreground/50'}`} />
              ))}
            </div>
            <span className="text-muted-foreground text-sm">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>

          <p className="text-base leading-relaxed">{product.description}</p>
          
          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <Button size="lg" className="w-full sm:w-auto flex-grow" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <MessageSquare className="mr-2 h-5 w-5" />
                Contact Seller
            </Button>
          </div>
        </div>
      </div>
      
      <Separator className="my-12"/>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Ratings & Reviews</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Mock Reviews */}
          <div className="flex gap-4">
            <Avatar>
              <AvatarImage src="https://i.pravatar.cc/150?u=review1" />
              <AvatarFallback>AJ</AvatarFallback>
            </Avatar>
            <div className="flex-grow">
              <div className="flex items-center justify-between">
                <p className="font-semibold">Alice Johnson</p>
                <div className="flex items-center">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-accent fill-accent" />)}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Absolutely delicious! The best honey I've ever tasted. Will be buying again.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Avatar>
              <AvatarImage src="https://i.pravatar.cc/150?u=review2" />
              <AvatarFallback>BW</AvatarFallback>
            </Avatar>
            <div className="flex-grow">
              <div className="flex items-center justify-between">
                <p className="font-semibold">Bob Williams</p>
                 <div className="flex items-center">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-accent fill-accent" />)}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Beautiful craftsmanship on the basket. It's both functional and a piece of art.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
