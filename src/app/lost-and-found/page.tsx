import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, MapPin, Calendar, User } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { lostAndFoundItems } from "@/lib/data";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

export default function LostAndFoundPage() {
  const lostItems = lostAndFoundItems.filter(item => item.status === 'lost');
  const foundItems = lostAndFoundItems.filter(item => item.status === 'found');

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Lost & Found</h1>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
          Report lost items or post items you have found to help our community.
        </p>
      </div>

      <div className="flex justify-end mb-8">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Report an Item
        </Button>
      </div>

      <Tabs defaultValue="lost" className="w-full max-w-6xl mx-auto">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="lost">Lost Items</TabsTrigger>
          <TabsTrigger value="found">Found Items</TabsTrigger>
        </TabsList>
        <TabsContent value="lost">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-8">
            {lostItems.map(item => {
              const image = PlaceHolderImages.find((img) => img.id === item.imageId);
              return (
                <Card key={item.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                   {image && (
                    <div className="relative h-56 w-full">
                        <Image
                            src={image.imageUrl}
                            alt={item.item}
                            fill
                            className="object-cover"
                            data-ai-hint={image.imageHint}
                        />
                         <Badge variant="destructive" className="absolute top-2 right-2 uppercase">{item.status}</Badge>
                    </div>
                   )}
                  <CardHeader>
                    <CardTitle>{item.item}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription>{item.description}</CardDescription>
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{item.location}</span>
                    </div>
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Lost {item.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span>Reported by: {item.contactName}</span>
                    </div>
                    <Button className="w-full mt-2">Contact Owner</Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
        <TabsContent value="found">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-8">
            {foundItems.map(item => {
              const image = PlaceHolderImages.find((img) => img.id === item.imageId);
              return (
                <Card key={item.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                   {image && (
                    <div className="relative h-56 w-full">
                        <Image
                            src={image.imageUrl}
                            alt={item.item}
                            fill
                            className="object-cover"
                            data-ai-hint={image.imageHint}
                        />
                        <Badge variant="secondary" className="absolute top-2 right-2 uppercase bg-green-600 text-white">{item.status}</Badge>
                    </div>
                   )}
                  <CardHeader>
                    <CardTitle>{item.item}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription>{item.description}</CardDescription>
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>Found at: {item.location}</span>
                    </div>
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Found {item.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span>Reported by: {item.contactName}</span>
                    </div>
                    <Button className="w-full mt-2">Claim Item</Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
