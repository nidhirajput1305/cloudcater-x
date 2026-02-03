import { Check, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function PricingPage() {
  return (
    <section className="min-h-screen bg-stone-50 px-6 py-24">
      <div className="max-w-5xl mx-auto text-center">
        <Badge className="mb-6 bg-orange-100 text-orange-700 border border-orange-300">
          Simple & Transparent Pricing
        </Badge>

        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Choose Your Cooking Power
        </h1>
        <p className="text-stone-600 text-lg mb-16">
          Start free. Upgrade when you’re hungry for more 🍝
        </p>

        {/* 2-column layout */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Free Plan */}
          <Card className="border-2">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <p className="text-stone-500 mb-6">For beginners</p>
              <p className="text-4xl font-bold mb-6">₹0</p>

              <ul className="space-y-3 mb-8 text-sm">
                <li className="flex gap-2"><Check /> 3 recipes/day</li>
                <li className="flex gap-2"><Check /> Ingredient scan</li>
                <li className="flex gap-2"><Check /> Basic AI suggestions</li>
              </ul>

              <Link href="/sign-up">
                <Button className="w-full">Get Started</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Pro Plan */}
          <Card className="border-4 border-orange-600 scale-105">
            <CardContent className="p-8">
              <Badge className="mb-4 bg-orange-600 text-white">
                Most Popular
              </Badge>

              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <p className="text-stone-500 mb-6">For daily cooks</p>
              <p className="text-4xl font-bold mb-6">₹299/mo</p>

              <ul className="space-y-3 mb-8 text-sm">
                <li className="flex gap-2"><Star /> Unlimited recipes</li>
                <li className="flex gap-2"><Star /> AI meal planning</li>
                <li className="flex gap-2"><Star /> Nutrition insights</li>
                <li className="flex gap-2"><Star /> Save favorites</li>
              </ul>

              <Link href="/sign-in">
                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  Upgrade Now
                </Button>
              </Link>
            </CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
}
