import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { emergencyContacts } from "@/lib/data";
import { Phone } from "lucide-react";

export default function SupportPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Emergency Contacts</h1>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
          Important contact numbers for emergency services in and around Charbagh.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="border rounded-lg bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px]">Service</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead className="text-right">Phone Number</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {emergencyContacts.map((contact) => (
                <TableRow key={contact.name}>
                  <TableCell className="font-medium">{contact.service}</TableCell>
                  <TableCell>{contact.name}</TableCell>
                  <TableCell className="text-right">
                    <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="flex items-center justify-end gap-2 hover:text-primary transition-colors">
                      <Phone className="h-4 w-4" />
                      <span>{contact.phone}</span>
                    </a>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
