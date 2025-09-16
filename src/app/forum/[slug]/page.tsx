import { notFound } from 'next/navigation';
import Link from 'next/link';
import { forumTopics } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, ArrowLeft } from 'lucide-react';


export default function ForumTopicPage({ params }: { params: { slug: string } }) {
  const topic = forumTopics.find((t) => t.slug === params.slug);

  if (!topic) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 max-w-4xl">
        <div className="mb-8">
            <Button variant="outline" asChild>
                <Link href="/forum">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Forum
                </Link>
            </Button>
        </div>

      <Card>
        <CardHeader>
          <Badge variant="secondary" className="w-fit mb-4">{topic.category}</Badge>
          <CardTitle className="text-3xl font-bold">{topic.title}</CardTitle>
          <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={topic.author.avatarUrl} alt={topic.author.name} />
                <AvatarFallback>{topic.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-medium">{topic.author.name}</span>
            </div>
            <span>{topic.createdAt}</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="prose max-w-none text-muted-foreground text-base">
            <p>{topic.content}</p>
          </div>
        </CardContent>
      </Card>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <MessageSquare className="h-6 w-6"/>
            {topic.replyCount} {topic.replyCount === 1 ? 'Reply' : 'Replies'}
        </h2>
        <div className="space-y-6">
            {topic.replies.map((reply) => (
                <Card key={reply.id} className="bg-card">
                    <CardHeader className="flex flex-row items-start gap-4">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={reply.author.avatarUrl} alt={reply.author.name} />
                            <AvatarFallback>{reply.author.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className='w-full'>
                            <div className="flex items-center justify-between">
                                <span className="font-semibold">{reply.author.name}</span>
                                <span className="text-xs text-muted-foreground">{reply.createdAt}</span>
                            </div>
                            <CardDescription className="pt-2">{reply.content}</CardDescription>
                        </div>
                    </CardHeader>
                </Card>
            ))}
        </div>
      </div>
      
      <Separator className="my-12" />

      <div>
        <h3 className="text-xl font-bold mb-4">Leave a Reply</h3>
        <form className="space-y-4">
          <Textarea placeholder="Write your reply here..." className="min-h-[120px]" />
          <Button>Post Reply</Button>
        </form>
      </div>

    </div>
  );
}
