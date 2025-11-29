'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, ShoppingCart } from 'lucide-react';
import type { Product } from '@/lib/data';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  const { user } = useUser();
  const router = useRouter();

  const handleAddToCart = () => {
    if (!user) {
      router.push('/login?redirect=/products/' + product.id);
    } else {
      // Logic to add to cart
      console.log('Added to cart:', product.name);
    }
  };

  return (
    <Card className="w-full flex flex-col overflow-hidden group transition-shadow hover:shadow-lg">
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`} className="block overflow-hidden">
          <Image
            src={product.image.imageUrl}
            alt={product.name}
            width={600}
            height={400}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={product.image.imageHint}
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-headline leading-tight mb-1">
          <Link
            href={`/products/${product.id}`}
            className="hover:text-primary transition-colors"
          >
            {product.name}
          </Link>
        </CardTitle>
        <CardDescription className="text-sm">
          by {product.farmer.name}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center">
        <div className="flex flex-col">
          <p className="text-lg font-bold text-primary">
            ${product.price.toFixed(2)}
          </p>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span>
              {product.rating} ({product.reviews})
            </span>
          </div>
        </div>
        <Button size="icon" variant="outline" onClick={handleAddToCart}>
          <ShoppingCart className="w-5 h-5" />
          <span className="sr-only">Add to Cart</span>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
