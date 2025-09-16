import { TranslateForm } from "@/components/TranslateForm";

export default function TranslatePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Multilingual Support</h1>
        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
          Get AI-powered translation suggestions for English, Urdu, and Pashto.
        </p>
      </div>
      <TranslateForm />
    </div>
  );
}
