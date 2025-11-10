import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Check, Copy } from "lucide-react";
import React, { useState } from "react";

const DashboardPage = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [customAlias, setCustomAlias] = useState("");

  const handleShorten = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      const alias = customAlias || Math.random().toString(36).substring(7);
      setShortUrl(`linkzap.co/${alias}`);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
            <p className="text-xs text-muted-foreground mt-2">
              Leave empty for auto-generated alias
            </p>
          </div>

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

      {/* Recent Links */}
      <div className="mt-12">
        <h2 className="text-xl font-bold text-foreground mb-4">Recent Links</h2>
        <Card className="border border-border">
          <div className="divide-y divide-border">
            {[
              {
                short: "linkzap.co/proj1",
                long: "https://github.com/my-project",
                clicks: 42,
              },
              {
                short: "linkzap.co/web",
                long: "https://mywebsite.com/about",
                clicks: 128,
              },
            ].map((link, i) => (
              <div key={i} className="p-4 hover:bg-muted/30 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono font-bold text-accent">
                      {link.short}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 truncate max-w-md">
                      {link.long}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-foreground">
                      {link.clicks} clicks
                    </span>
                    <Button size="sm" variant="outline">
                      Edit
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
