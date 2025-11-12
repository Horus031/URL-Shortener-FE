import { createUrlForUser } from "@/api/requests/url";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { User } from "@/types/user";
import { useMutation } from "@tanstack/react-query";
import { Check, Copy } from "lucide-react";
import React, { useState } from "react";

const DashboardPage = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [customAlias, setCustomAlias] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const storedUser: User = JSON.parse(localStorage.getItem("user") ?? "null");

  const { mutateAsync } = useMutation({
    mutationFn: () => createUrlForUser(url, customAlias),

    onSuccess: (res) => {
      setShortUrl(res?.shortUrl ?? "");
    },
  });

  const handleShorten = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    if (customAlias.length !== 0 && customAlias.length !== 6) {
      setErrorMessage(
        `Custom alias must be 6 characters long, you entered ${customAlias.length} characters`
      );
      return;
    }
    if (!url) return;

    mutateAsync();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  console.log(shortUrl);
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Shorten Your URL
        </h1>
        <p className="text-muted-foreground">
          Paste a long URL and we'll create a short link for you
        </p>
      </div>

      <Card className="p-8 border border-border bg-card shadow-sm mb-8">
        <form onSubmit={handleShorten} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Long URL
            </label>
            <Input
              type="url"
              placeholder="https://example.com/very/long/url/that/needs/shortening"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
              className="w-full h-12"
            />
          </div>

          {storedUser && (
            <div>
              <label className="block text-sm font-medium text-foreground mb-3">
                Custom Alias (Optional)
              </label>
              <Input
                type="text"
                placeholder="my-link"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
                className="w-full h-12"
              />
              <p className="text-xs mt-2 text-red-500">{errorMessage}</p>
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 font-medium"
          >
            Shorten URL
          </Button>
        </form>
      </Card>

      {shortUrl && (
        <Card className="p-8 border border-accent/30 bg-accent/5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                Your Short Link
              </p>
              <p className="text-2xl font-mono font-bold text-accent">
                {shortUrl}
              </p>
            </div>
            <Button
              onClick={handleCopy}
              size="lg"
              className={`transition-colors ${
                copied
                  ? "bg-green-500 text-white hover:bg-green-600"
                  : "bg-accent text-accent-foreground hover:bg-accent/90"
              }`}
            >
              {copied ? (
                <Check className="w-5 h-5" />
              ) : (
                <Copy className="w-5 h-5" />
              )}
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default DashboardPage;
