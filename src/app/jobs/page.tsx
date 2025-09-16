import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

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

      <div className="max-w-4xl mx-auto text-center">
         <Card>
            <CardHeader>
                <CardTitle>Coming Soon!</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>
                    The jobs board is currently under construction. Please check back later for job postings.
                </CardDescription>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
