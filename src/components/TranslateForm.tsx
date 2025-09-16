"use client";

import { useState } from "react";
import { getTranslationSuggestions } from "@/app/translate/actions";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

type TranslationState = {
  english?: string;
  urdu?: string;
  pashto?: string;
  dari?: string;
} | null;

export function TranslateForm() {
  const [text, setText] = useState("");
  const [translations, setTranslations] = useState<TranslationState>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim()) return;

    setIsLoading(true);
    setError(null);
    setTranslations(null);

    const result = await getTranslationSuggestions({ text });

    if (result.success && result.data) {
      setTranslations(result.data);
    } else {
      setError(result.error || "An unknown error occurred.");
    }
    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          placeholder="Enter text to translate..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="min-h-[150px] text-lg bg-card"
          required
        />
        <Button type="submit" disabled={isLoading || !text.trim()} className="w-full sm:w-auto">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Translating...
            </>
          ) : (
            "Suggest Translations"
          )}
        </Button>
      </form>

      {error && (
        <Card className="bg-destructive/10 border-destructive text-destructive-foreground">
          <CardHeader>
            <CardTitle>Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      )}

      {translations && (
        <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-center">Translation Suggestions</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader>
                <CardTitle>English</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{translations.english}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Urdu (اردو)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-right" dir="rtl">{translations.urdu}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Pashto (پښتو)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-right" dir="rtl">{translations.pashto}</p>
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle>Dari (دری)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-right" dir="rtl">{translations.dari}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
