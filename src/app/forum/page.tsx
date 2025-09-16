import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, CardContent } from "@/components/ui/card";
import { PlusCircle, MessageSquare } from "lucide-react";
import { forumTopics } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ForumPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Community Forum</h1>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
          Engage in discussions, ask questions, and connect with fellow community members.
        </p>
      </div>

      <div className="flex justify-end mb-8">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create New Topic
        </Button>
      </div>

      <div className="space-y-6">
        {forumTopics.map((topic) => (
          <Card key={topic.id} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <Link href={`/forum/${topic.slug}`}>
                  <CardTitle className="hover:text-primary transition-colors">{topic.title}</CardTitle>
              </Link>
              <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={topic.author.avatarUrl} alt={topic.author.name} />
                    <AvatarFallback>{topic.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span>{topic.author.name}</span>
                </div>
                <span>{topic.createdAt}</span>
                <Badge variant="secondary">{topic.category}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="line-clamp-2">{topic.excerpt}</CardDescription>
            </CardContent>
            <CardFooter className="flex justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <MessageSquare className="h-5 w-5" />
                    <span>{topic.replyCount} Replies</span>
                </div>
                <Button variant="outline" size="sm" asChild>
                    <Link href={`/forum/${topic.slug}`}>
                        View Topic
                    </Link>
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
