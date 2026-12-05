import { Heart, Search, Sparkles } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-6 py-16">
      <section className="space-y-3">
        <Badge variant="primary">Design system preview</Badge>

        <h1 className="text-4xl font-bold tracking-tight">Discover something delicious.</h1>

        <p className="text-muted">Your next favorite recipe is just around the corner.</p>
      </section>

      <section className="flex flex-wrap gap-3">
        <Button>
          <Sparkles size={18} />
          Surprise me!
        </Button>

        <Button variant="secondary">Explore recipes</Button>

        <Button variant="outline">Learn more</Button>

        <Button variant="ghost" size="icon" aria-label="Favorites">
          <Heart size={18} />
        </Button>
      </section>

      <section className="max-w-lg">
        <Input placeholder="Search for recipes..." />
      </section>

      <section>
        <Card className="max-w-md">
          <CardHeader>
            <Badge variant="success">Popular recipe</Badge>
            <CardTitle>Italian Pasta</CardTitle>
            <CardDescription>A delicious meal for your next dinner.</CardDescription>
          </CardHeader>

          <CardContent>
            <Button className="w-full">
              <Search size={18} />
              Discover recipe
            </Button>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
