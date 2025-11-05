import { ShoppingBag, Globe, Trophy } from "lucide-react";
import { Button } from "./ui/button";

export function HowToEnter() {
  const steps = [
    {
      icon: ShoppingBag,
      number: "1",
      title: "Purchase Any Adult Edition Kit",
      description: "Choose from our collection of globally-inspired Adult Edition Cooking Kits. Each purchase qualifies as one entry.",
      buttonText: "Shop Kits",
      buttonVariant: "outline" as const
    },
    {
      icon: Globe,
      number: "2",
      title: "Register Your Order Online",
      description: "Visit our giveaway portal and submit your order number. You'll receive an instant confirmation email.",
      buttonText: "Register Now",
      buttonVariant: "outline" as const
    },
    {
      icon: Trophy,
      number: "3",
      title: "Win Your Tropical Escape",
      description: "Winner will be drawn on December 15, 2025. The more kits you purchase, the more chances to win!",
      buttonText: "View Rules",
      buttonVariant: "outline" as const
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl text-[#0E0554] mb-4">
              How to Enter
            </h2>
            <p className="text-lg text-gray-600">
              Three simple steps to your dream vacation
            </p>
          </div>

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-20 left-[55%] w-[90%] h-0.5 bg-[#E0E0E0]"></div>
                )}
                
                <div className="relative bg-white rounded-2xl p-6 text-center h-full">
                  {/* Number badge */}
                  <div className="mx-auto w-14 h-14 bg-[#FF6B4A] rounded-full flex items-center justify-center text-white text-xl mb-6">
                    {step.number}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg text-[#0E0554] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-6">
                    {step.description}
                  </p>

                  {/* Button */}
                  <Button 
                    variant={step.buttonVariant}
                    size="sm"
                    className="border-[#40BFC1] text-[#40BFC1] hover:bg-[#40BFC1] hover:text-white rounded-full px-6"
                  >
                    {step.buttonText}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button 
              size="lg"
              className="bg-[#40BFC1] hover:bg-[#35a5a7] text-white rounded-full px-12 py-6 uppercase tracking-wide transition-all transform hover:scale-105"
            >
              Enter Now
            </Button>
            
            <p className="mt-8 text-sm text-gray-600 max-w-3xl mx-auto">
              It's simple. Buy any Adult Edition box or subscription between October 21 and November 30 and you're automatically entered to win.<br />
              <span className="text-[#40BFC1]">Note: More boxes = more entries!</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
