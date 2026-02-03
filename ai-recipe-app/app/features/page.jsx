import {
  Camera,
  Brain,
  Sparkles,
  ShieldCheck,
  Flame,
  Clock,
  Heart,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FEATURES = [
  {
    icon: Camera,
    title: "AI Ingredient Detection",
    desc: "Scan fridge photos and automatically detect available ingredients using computer vision."
  },
  {
    icon: Brain,
    title: "Smart Recipe Generation",
    desc: "Get personalized recipes based on your ingredients, diet, and taste preferences."
  },
  {
    icon: Sparkles,
    title: "Creative Cooking Ideas",
    desc: "Discover unique meal ideas you’d never think of on your own."
  },
  {
    icon: Flame,
    title: "Reduce Food Waste",
    desc: "Turn leftovers into delicious meals and save money every week."
  },
  {
    icon: Clock,
    title: "Quick & Easy Recipes",
    desc: "Optimized cooking steps that save time without sacrificing flavor."
  },
  {
    icon: Heart,
    title: "Health-Aware Suggestions",
    desc: "Nutrition-friendly recipes with calorie and ingredient insights."
  },
  {
    icon: ShieldCheck,
    title: "Secure & Private",
    desc: "Your data is encrypted and never shared with third parties."
  }
];

export default function FeaturesPage() {
  return (
    <section className="min-h-screen bg-stone-50 px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Powerful Features
        </h1>
        <p className="text-stone-600 text-lg mb-16 max-w-2xl">
          CloudCater X combines AI, creativity, and simplicity to make
          everyday cooking smarter and stress-free.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="border-2 hover:border-orange-600 transition-all"
              >
                <CardContent className="p-8">
                  <Icon className="w-8 h-8 text-orange-600 mb-4" />
                  <h3 className="text-xl font-bold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-stone-600">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
