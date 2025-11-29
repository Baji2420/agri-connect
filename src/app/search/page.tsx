'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/product-card';
import { products } from '@/lib/data';
import { Product } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  
  const filteredProducts = products.filter((product: Product) =>
    product.name.toLowerCase().includes(query?.toLowerCase() || '') ||
    product.description.toLowerCase().includes(query?.toLowerCase() || '') ||
    product.farmer.name.toLowerCase().includes(query?.toLowerCase() || '')
  );

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl font-headline font-bold mb-2">Search Results</h1>
      <p className="text-muted-foreground mb-8">
        {filteredProducts.length > 0
          ? `Found ${filteredProducts.length} products for "${query}"`
          : `No products found for "${query}"`}
      </p>
      
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">Try searching for something else.</p>
        </div>
      )}
    </div>
  );
}


export default function SearchPage() {
  return (
    <Suspense fallback={<SearchSkeleton />}>
      <SearchResults />
    </Suspense>
  );
}

function SearchSkeleton() {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <Skeleton className="h-10 w-1/2 mb-2" />
            <Skeleton className="h-6 w-1/4 mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="space-y-2">
                        <Skeleton className="h-48 w-full" />
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-8 w-1/4" />
                    </div>
                ))}
            </div>
        </div>
    )
}
