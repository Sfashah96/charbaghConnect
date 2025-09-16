import Link from 'next/link';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Map, LifeBuoy, Languages, MessageSquare, Briefcase, Building, SearchX } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { tourismAttractions, businesses, forumTopics } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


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
    icon: <Building className="h-8 w-8 text-primary" />,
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
  {
    title: 'Jobs',
    description: 'Find job opportunities within the community.',
    href: '/jobs',
    icon: <Briefcase className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Lost & Found',
    description: 'Report lost items or post items you have found.',
    href: '/lost-and-found',
    icon: <SearchX className="h-8 w-8 text-primary" />,
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  if (!heroImage) {
    // Fallback or loading state in case image isn't found
    return <div>Loading...</div>;
  }
  
  const featuredAttractions = tourismAttractions.slice(0, 3);
  const featuredBusinesses = businesses.slice(0, 3);
  const recentTopics = forumTopics.slice(0, 3);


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
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
        <div className="relative container mx-auto h-full flex flex-col items-center justify-center text-center text-white space-y-6 px-4">
          <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            Welcome to SwatConnect
          </h1>
          <p className="max-w-[800px] text-lg md:text-xl text-gray-200">
            Your digital gateway to the heart of Charbagh, Swat. Discover local stories, find opportunities, and connect with your community like never before.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transform hover:-translate-y-1 transition-transform">
              <Link href="/tourism">Explore Tourism <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="shadow-lg transform hover:-translate-y-1 transition-transform">
              <Link href="/businesses">Find Businesses</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-3">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground font-semibold">
                Key Features
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Everything Charbagh, All in One Place
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                From local attractions and business directories to community support and language tools, we've designed this platform to bring Charbagh closer to you.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-stretch gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 mt-12">
            {quickLinks.slice(0, 6).map((link) => (
              <Link href={link.href} key={link.title} className="block group">
                <Card className="h-full border-2 border-transparent group-hover:border-primary group-hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1">
                  <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    {link.icon}
                    <CardTitle className="text-xl font-semibold">{link.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{link.description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
           <div className="mx-auto max-w-5xl mt-8 flex justify-center">
             <Link href={quickLinks[6].href} key={quickLinks[6].title} className="block group w-full lg:w-1/3 md:w-1/2 sm:w-2/3">
                <Card className="h-full border-2 border-transparent group-hover:border-primary group-hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1">
                  <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    {quickLinks[6].icon}
                    <CardTitle className="text-xl font-semibold">{quickLinks[6].title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{quickLinks[6].description}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
           </div>
        </div>
      </section>
      
      <section className="w-full py-16 md:py-24 lg:py-32 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Popular Attractions</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Discover the most beautiful and visited places in and around Charbagh.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
            {featuredAttractions.map((attraction) => {
              const image = PlaceHolderImages.find((img) => img.id === attraction.imageId);
              return (
                <Card key={attraction.id} className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
                  <div className="relative h-64 w-full">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={attraction.name}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold">{attraction.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="line-clamp-3">{attraction.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
           <div className="text-center mt-12">
            <Button asChild>
              <Link href="/tourism">Explore All Attractions <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="w-full py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Featured Businesses</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                    Support local businesses and find the services you need.
                </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {featuredBusinesses.map((business) => {
                    const image = PlaceHolderImages.find((img) => img.id === business.imageId);
                    return (
                        <Link key={business.id} href={`/businesses/${business.slug}`} className="block group">
                            <Card className="overflow-hidden h-full shadow-md hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2">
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
                                        <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors">{business.name}</CardTitle>
                                        <Badge variant="secondary" className="capitalize shrink-0">{business.category}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="line-clamp-2">{business.description}</CardDescription>
                                </CardContent>
                            </Card>
                        </Link>
                    );
                })}
            </div>
            <div className="text-center mt-12">
                <Button asChild>
                    <Link href="/businesses">View Full Directory <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
            </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 lg:py-32 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Recent Discussions</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                    Join the conversation and see what the community is talking about.
                </p>
            </div>
            <div className="space-y-6 max-w-4xl mx-auto">
                {recentTopics.map((topic) => (
                    <Card key={topic.id} className="hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
                        <CardHeader>
                            <Link href={`/forum/${topic.slug}`}>
                                <CardTitle className="text-xl font-semibold hover:text-primary transition-colors">{topic.title}</CardTitle>
                            </Link>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                                <div className="flex items-center gap-2">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={topic.author.avatarUrl} alt={topic.author.name} />
                                        <AvatarFallback>{topic.author.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{topic.author.name}</span>
                                </div>
                                <span>{topic.createdAt}</span>
                                <Badge variant="outline">{topic.category}</Badge>
                            </div>
                        </CardHeader>
                    </Card>
                ))}
            </div>
            <div className="text-center mt-12">
                <Button asChild>
                    <Link href="/forum">Visit The Forum <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}
