import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Briefcase, MapPin, Clock } from "lucide-react";
import { jobs } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export default function JobsPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Jobs Board</h1>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
          Find your next career opportunity within the Charbagh community.
        </p>
      </div>

      <div className="flex justify-end mb-8">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Post a Job
        </Button>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {jobs.map((job) => (
          <Card key={job.id} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{job.title}</CardTitle>
                  <CardDescription className="pt-1">{job.company}</CardDescription>
                </div>
                <Badge variant="secondary">{job.type}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{job.description}</p>
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 text-sm text-muted-foreground">
                 <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    <span>{job.company}</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location}</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{job.postedAt}</span>
                 </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
