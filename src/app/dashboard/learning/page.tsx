
'use client';
import { useState } from 'react';
import { getPersonalizedLearningResources } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { products, orders } from '@/lib/data';
import { Loader, BookOpen, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function LearningPage() {
  const [loading, setLoading] = useState(false);
  const [resources, setResources] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateResources = async () => {
    setLoading(true);
    setError(null);
    setResources([]);

    const mockFarmerData = {
      farmerId: 'farmer-123',
      productListings: products.map(p => p.name),
      pastOrders: orders.map(o => o.items.map(i => i.name)).flat(),
    };

    try {
      const result = await getPersonalizedLearningResources(mockFarmerData);
      if (result && result.learningResources) {
        setResources(result.learningResources);
      } else {
        setError('Could not generate learning resources. Please try again.');
      }
    } catch (e) {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-full">
                <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <div>
                <CardTitle className="text-3xl font-headline">AI Learning Center</CardTitle>
                <CardDescription>Get personalized tips to improve your products and grow your business.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center p-8 border-2 border-dashed border-muted-foreground/30 rounded-lg">
            <p className="mb-4 text-muted-foreground">Click the button below to use AI to analyze your current products and sales to generate personalized learning resources for you.</p>
            <Button onClick={handleGenerateResources} disabled={loading}>
              {loading ? (
                <>
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate My Resources
                </>
              )}
            </Button>
          </div>

          {error && (
            <Alert variant="destructive" className="mt-6">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {resources.length > 0 && (
            <div className="mt-8">
              <h3 className="text-2xl font-headline font-semibold mb-4">Your Personalized Resources</h3>
              <ul className="space-y-4">
                {resources.map((resource, index) => (
                  <li key={index} className="p-4 bg-card rounded-lg border shadow-sm">
                    <p>{resource}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
        <CardFooter>
            <p className="text-xs text-muted-foreground">Powered by Google Gemini</p>
        </CardFooter>
      </Card>
    </div>
  );
}
