import { Link } from "react-router-dom";
import { Sparkles, Shirt, Cloud, MessageCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brass-400/15 text-brass-600 dark:text-brass-300 mb-5">
            <Sparkles size={13} /> AI-assisted styling
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.1] text-plum-950 dark:text-ivory-100 mb-5">
            Your closet,<br />
            <span className="italic text-plum-600 dark:text-brass-300">catalogued and combined.</span>
          </h1>
          <p className="text-plum-800/80 dark:text-ivory-200/70 text-lg leading-relaxed mb-8 max-w-md">
            Photograph what you own, and let OutfitOracle assemble outfits for the weather,
            the occasion, and your own sense of what goes together — all running on your machine.
          </p>
          <div className="flex items-center gap-3">
            <Link
              to={user ? "/dashboard" : "/register"}
              className="px-6 py-3 rounded-full bg-plum-600 hover:bg-plum-700 text-ivory-50 font-semibold transition-colors"
            >
              {user ? "Go to dashboard" : "Get started"}
            </Link>
            {!user && (
              <Link
                to="/login"
                className="px-6 py-3 rounded-full border border-plum-700/20 dark:border-ivory-200/20 text-plum-800 dark:text-ivory-100 font-semibold hover:bg-plum-800/5 dark:hover:bg-ivory-100/5 transition-colors"
              >
                Log in
              </Link>
            )}
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="hang-tag aspect-[3/4] rounded-2xl bg-plum-600 flex items-center justify-center mt-8 shadow-xl shadow-plum-950/20">
              <Shirt size={44} className="text-ivory-50/90" />
            </div>
            <div className="hang-tag aspect-[3/4] rounded-2xl bg-brass-400 flex items-center justify-center shadow-xl shadow-plum-950/10">
              <Cloud size={44} className="text-plum-950/80" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-24 grid sm:grid-cols-3 gap-6">
        {[
          {
            icon: Shirt,
            title: "Catalogue your wardrobe",
            body: "Snap a photo of each piece and tag its type, color, and season. Filter and search it all in seconds.",
          },
          {
            icon: Cloud,
            title: "Weather-aware outfits",
            body: "Generated outfits account for today's temperature and conditions, so you're never underdressed.",
          },
          {
            icon: MessageCircle,
            title: "Ask your stylist",
            body: "Chat with an AI assistant that already knows what's in your closet — no describing required.",
          },
        ].map((f, i) => (
          <div key={i} className="p-6 rounded-2xl bg-ivory-100 dark:bg-plum-900 border border-plum-800/5 dark:border-ivory-100/5">
            <f.icon size={22} className="text-plum-600 dark:text-brass-300 mb-3" />
            <h3 className="font-display font-semibold text-plum-950 dark:text-ivory-100 mb-1.5">{f.title}</h3>
            <p className="text-sm text-plum-800/70 dark:text-ivory-200/60 leading-relaxed">{f.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
