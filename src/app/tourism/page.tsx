import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { tourismAttractions } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function TourismPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Tourism in Charbagh</h1>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
          Discover the natural beauty and historical sites around Charbagh, Swat.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
        {tourismAttractions.map((attraction) => {
          const image = PlaceHolderImages.find((img) => img.id === attraction.imageId);
          return (
            <Card key={attraction.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col sm:flex-row">
              <div className="relative h-64 sm:h-auto sm:w-1/3 w-full flex-shrink-0">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={attraction.name}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                )}
              </div>
              <div className="flex flex-col justify-center">
                <CardHeader>
                  <CardTitle className="text-2xl">{attraction.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{attraction.description}</CardDescription>
                </CardContent>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
