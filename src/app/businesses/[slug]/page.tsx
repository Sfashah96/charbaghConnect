
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { businesses, Business } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Phone, MapPin, User, Building, CalendarDays, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BusinessDetailPage({ params }: { params: { slug: string } }) {
  const business = businesses.find((b) => b.slug === params.slug);

  if (!business) {
    notFound();
  }

  const relatedBusinesses = businesses.filter(
    (b) => b.category === business.category && b.id !== business.id
  ).slice(0, 3);

  const image = PlaceHolderImages.find((img) => img.id === business.imageId);
  
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${business.location.lat},${business.location.lng}`;
  const embedMapsUrl = `https://maps.google.com/maps?q=${business.location.lat},${business.location.lng}&z=15&output=embed`;

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-2">
          <div className="relative h-96 w-full rounded-lg overflow-hidden mb-8 shadow-lg">
            {image && (
              <Image
                src={image.imageUrl}
                alt={business.name}
                fill
                priority
                className="object-cover"
                data-ai-hint={image.imageHint}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
                <Badge variant="secondary" className="capitalize mb-2">{business.category}</Badge>
                <h1 className="text-3xl font-bold text-primary-foreground sm:text-4xl">{business.name}</h1>
            </div>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>About {business.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground">{business.description}</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Business Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Building className="h-5 w-5 text-primary" />
                <span className="font-medium">Category:</span>
                <span className="text-muted-foreground capitalize">{business.category}</span>
              </div>
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-primary" />
                <span className="font-medium">Owner:</span>
                <span className="text-muted-foreground">{business.ownerName}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <span className="font-medium">Phone:</span>
                <a href={`tel:${business.phone}`} className="text-muted-foreground hover:text-primary">{business.phone}</a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-1" />
                <div>
                  <span className="font-medium">Address:</span>
                  <p className="text-muted-foreground">{business.address}</p>
                </div>
              </div>
               <div className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 text-primary" />
                <span className="font-medium">Member Since:</span>
                <span className="text-muted-foreground">{new Date(business.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Location</CardTitle>
                <Button variant="outline" size="sm" asChild>
                    <Link href={googleMapsUrl} target="_blank">
                        Open Map
                        <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
                <div className="aspect-video rounded-md overflow-hidden border">
                    <iframe
                        src={embedMapsUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`Map of ${business.name}`}
                    ></iframe>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {relatedBusinesses.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8 text-center">Related Businesses</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {relatedBusinesses.map((related) => {
                const relatedImage = PlaceHolderImages.find((img) => img.id === related.imageId);
                return (
                    <Link key={related.id} href={`/businesses/${related.slug}`} className="block group">
                    <Card className="overflow-hidden h-full shadow-md hover:shadow-xl transition-shadow duration-300">
                        <div className="relative h-48 w-full">
                        {relatedImage && (
                            <Image
                            src={relatedImage.imageUrl}
                            alt={related.name}
                            fill
                            className="object-cover"
                            data-ai-hint={relatedImage.imageHint}
                            />
                        )}
                        </div>
                        <CardHeader>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">{related.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <CardDescription className="line-clamp-2">{related.description}</CardDescription>
                        </CardContent>
                    </Card>
                    </Link>
                )
            })}
          </div>
        </div>
      )}
    </div>
  );
}
