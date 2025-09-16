
import Link from 'next/link';
import Image from 'next/image';
import { businesses } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export default function BusinessesPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Local Business Directory</h1>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
          Find and support local businesses in the Charbagh community.
        </p>
      </div>

      <div className="mb-8 max-w-2xl mx-auto">
        <div className="flex gap-2">
            <Input
            type="search"
            placeholder="Search by name or category..."
            className="flex-1"
            />
            <Button type="submit">
                <Search className="h-4 w-4 mr-2" />
                Search
            </Button>
        </div>
        <div className="flex justify-center gap-2 mt-4 flex-wrap">
            <Button variant="ghost">All</Button>
            <Button variant="ghost">Hotels</Button>
            <Button variant="ghost">Restaurants</Button>
            <Button variant="ghost">Shops</Button>
            <Button variant="ghost">Clinics</Button>
            <Button variant="ghost">Services</Button>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {businesses.map((business) => {
          const image = PlaceHolderImages.find((img) => img.id === business.imageId);
          return (
            <Link key={business.id} href={`/businesses/${business.slug}`} className="block group">
              <Card className="overflow-hidden h-full shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-56 w-full">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={business.name}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="group-hover:text-primary transition-colors">{business.name}</CardTitle>
                    <Badge variant="secondary" className="capitalize shrink-0">{business.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{business.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
