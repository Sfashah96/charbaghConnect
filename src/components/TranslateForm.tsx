"use client";

import { useState } from "react";
import { getTranslationSuggestions } from "@/app/translate/actions";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type TranslationState = {
  english?: string;
  urdu?: string;
  pashto?: string;
  dari?: string;
} | null;

const availableLanguages = [
    { id: "english", label: "English" },
    { id: "urdu", label: "Urdu" },
    { id: "pashto", label: "Pashto" },
    { id: "dari", label: "Dari" },
];

export function TranslateForm() {
  const [text, setText] = useState("");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(["english", "urdu", "pashto", "dari"]);
  const [translations, setTranslations] = useState<TranslationState>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLanguageChange = (langId: string) => {
    setSelectedLanguages(prev => 
      prev.includes(langId) ? prev.filter(id => id !== langId) : [...prev, langId]
    );
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!text.trim() || selectedLanguages.length === 0) return;

    setIsLoading(true);
    setError(null);
    setTranslations(null);

    const result = await getTranslationSuggestions({ text, targetLanguages: selectedLanguages });

    if (result.success && result.data) {
      setTranslations(result.data);
    } else {
      setError(result.error || "An unknown error occurred.");
    }
    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <Textarea
          placeholder="Enter text to translate..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="min-h-[150px] text-lg bg-card"
          required
        />

        <div className="space-y-4">
            <h4 className="font-medium">Select languages to translate into:</h4>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
                {availableLanguages.map(lang => (
                    <div key={lang.id} className="flex items-center space-x-2">
                        <Checkbox
                            id={lang.id}
                            checked={selectedLanguages.includes(lang.id)}
                            onCheckedChange={() => handleLanguageChange(lang.id)}
                        />
                        <Label htmlFor={lang.id} className="text-base font-normal">
                            {lang.label}
                        </Label>
                    </div>
                ))}
            </div>
        </div>

        <Button type="submit" disabled={isLoading || !text.trim() || selectedLanguages.length === 0} className="w-full sm:w-auto">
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
            {translations.english && (
              <Card>
                <CardHeader>
                  <CardTitle>English</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{translations.english}</p>
                </CardContent>
              </Card>
            )}
            {translations.urdu && (
              <Card>
                <CardHeader>
                  <CardTitle>Urdu (اردو)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-right" dir="rtl">{translations.urdu}</p>
                </CardContent>
              </Card>
            )}
            {translations.pashto && (
              <Card>
                <CardHeader>
                  <CardTitle>Pashto (پښتو)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-right" dir="rtl">{translations.pashto}</p>
                </CardContent>
              </Card>
            )}
            {translations.dari && (
              <Card>
                <CardHeader>
                  <CardTitle>Dari (دری)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-right" dir="rtl">{translations.dari}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
