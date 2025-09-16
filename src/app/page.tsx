import Link from 'next/link';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Map, LifeBuoy, Languages, MessageSquare, Briefcase } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const quickLinks = [
  {
    title: 'Tourism',
    description: 'Explore the scenic beauty and attractions of Charbagh.',
    href: '/tourism',
    icon: <Map className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Business Directory',
    description: 'Find local businesses and services in the community.',
    href: '/businesses',
    icon: <Briefcase className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Forum',
    description: 'Join community discussions on various topics.',
    href: '/forum',
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Emergency Support',
    description: 'Find contact information for essential services.',
    href: '/support',
    icon: <LifeBuoy className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Translate',
    description: 'Get multilingual support for local languages.',
    href: '/translate',
    icon: <Languages className="h-8 w-8 text-primary" />,
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  if (!heroImage) {
    // Fallback or loading state in case image isn't found
    return <div>Loading...</div>;
  }

  return (
    <div>
      <section className="relative w-full h-[60vh] md:h-[75vh]">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto h-full flex flex-col items-center justify-center text-center text-primary-foreground space-y-4 px-4">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Welcome to SwatConnect
          </h1>
          <p className="max-w-[700px] text-lg md:text-xl">
            Your digital gateway to the Charbagh Swat community. Discover local news, services, and connect with your neighbors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/tourism">Explore Tourism <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/support">Get Support</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-muted-foreground">
                Key Features
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Everything You Need, All in One Place
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                From local attractions to emergency services and language tools, we've got you covered.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-2 mt-12">
            {quickLinks.map((link) => (
              <Link href={link.href} key={link.title} className="block group">
                <Card className="h-full border-2 border-transparent group-hover:border-primary group-hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1">
                  <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    {link.icon}
                    <CardTitle className="text-xl">{link.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{link.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
