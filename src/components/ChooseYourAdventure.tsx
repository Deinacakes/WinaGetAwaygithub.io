import { Check, Shield, Truck, Award } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

export function ChooseYourAdventure() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#E8F5F5]">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl text-[#0E0554] mb-4">
              Choose Your Adventure
            </h2>
            <p className="text-lg text-gray-600">
              Cook. Explore. Escape.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Single Kit */}
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-center mb-6">
                <Badge className="bg-[#0E0554] text-white px-4 py-1 rounded-full mb-4">
                  One-Time Purchase
                </Badge>
                <h3 className="text-2xl text-[#0E0554] mb-2">
                  Single Kit
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl text-[#FF6B4A]">$39</span>
                  <span className="text-gray-500">/kit</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Perfect for trying something new
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="bg-[#40BFC1]/10 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-[#40BFC1]" />
                  </div>
                  <span className="text-gray-700">3 Authentic Recipe Cards</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#40BFC1]/10 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-[#40BFC1]" />
                  </div>
                  <span className="text-gray-700">Drink Pairing Brochure</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#40BFC1]/10 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-[#40BFC1]" />
                  </div>
                  <span className="text-gray-700">Shopping List & Explorer Booklet</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#40BFC1]/10 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-[#40BFC1]" />
                  </div>
                  <span className="text-gray-700">1 Giveaway Entry</span>
                </li>
              </ul>

              <Button className="w-full bg-[#FF6B4A] hover:bg-[#ff5533] text-white rounded-full py-6 transition-all transform hover:scale-105">
                Buy Now
              </Button>
            </div>

            {/* Subscribe & Save */}
            <div className="bg-white rounded-3xl p-8 shadow-xl relative border-2 border-[#FF6B4A]">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FF6B4A] text-white px-6 py-1 rounded-full">
                Most Popular
              </Badge>
              
              <div className="text-center mb-6 mt-2">
                <Badge className="bg-[#0E0554] text-white px-4 py-1 rounded-full mb-4">
                  Monthly Adventure
                </Badge>
                <h3 className="text-2xl text-[#0E0554] mb-2">
                  Subscribe & Save
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl text-[#FF6B4A]">$34</span>
                  <span className="text-gray-500">/month</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Save 15% with subscription
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="bg-[#40BFC1]/10 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-[#40BFC1]" />
                  </div>
                  <span className="text-gray-700">Everything in Single Kit</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#40BFC1]/10 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-[#40BFC1]" />
                  </div>
                  <span className="text-gray-700">New Country Every Month</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#40BFC1]/10 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-[#40BFC1]" />
                  </div>
                  <span className="text-gray-700">Cancel Anytime</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-[#40BFC1]/10 rounded-full p-1 mt-0.5">
                    <Check className="w-4 h-4 text-[#40BFC1]" />
                  </div>
                  <span className="text-gray-700">1 Entry per Month</span>
                </li>
              </ul>

              <Button className="w-full bg-[#FF6B4A] hover:bg-[#ff5533] text-white rounded-full py-6 transition-all transform hover:scale-105">
                Start Subscription
              </Button>
            </div>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#40BFC1]" />
              <span>Secure Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#40BFC1]" />
              <span>Free Shipping on Orders $50+</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#40BFC1]" />
              <span>Money-Back Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
