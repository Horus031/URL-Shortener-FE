import { Link } from "react-router-dom";
import { Button } from "../ui/button";

const HeroSection = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-20">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-block mb-4 px-3 py-1 bg-accent/10 rounded-full border border-accent/20">
          <span className="text-accent font-medium text-sm">
            🚀 Powerful URL Shortener
          </span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
          Shorten URLs,
          <br className="hidden md:block" /> Track Impact
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Create short links in seconds. Track clicks, scan QR codes, and get
          detailed analytics. Perfect for marketing campaigns and personal use.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/auth/register">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Get Started Free
            </Button>
          </Link>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-20">
        {[
          {
            icon: "🔗",
            title: "Instant Shortening",
            desc: "Create short links in one click",
          },
          {
            icon: "📊",
            title: "Advanced Analytics",
            desc: "Track every click and visitor",
          },
          {
            icon: "📱",
            title: "QR Codes",
            desc: "Scan and generate QR codes instantly",
          },
        ].map((feature, i) => (
          <div
            key={i}
            className="p-6 rounded-lg bg-card border border-border hover:border-accent/50 transition-colors"
          >
            <div className="text-4xl mb-3">{feature.icon}</div>
            <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
            <p className="text-muted-foreground text-sm">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
