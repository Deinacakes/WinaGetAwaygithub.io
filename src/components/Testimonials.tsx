import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah M.",
      location: "Portland, OR",
      text: "The Adult Edition kits are incredible! We've traveled the world through our kitchen. Can't wait to try for the Margaritaville trip!",
      rating: 5
    },
    {
      name: "Michael & Jessica",
      location: "Austin, TX",
      text: "Date night just got so much better. These kits are sophisticated, fun, and delicious. The giveaway is the cherry on top!",
      rating: 5
    },
    {
      name: "David L.",
      location: "Seattle, WA",
      text: "I've tried 6 countries so far and every kit has been amazing. The recipes are authentic and the ingredients are top-quality.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl text-[#0E0554] mb-4">
              What Our Culinary Explorers Say
            </h2>
            <p className="text-lg text-gray-600">
              Join thousands of food lovers discovering the world one meal at a time
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-[#FAFAFA] rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#F7D047] text-[#F7D047]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-[#0E0554]">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 text-center">
            <div>
              <div className="text-4xl text-[#40BFC1] mb-2">50,000+</div>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl text-[#40BFC1] mb-2">25+</div>
              <p className="text-gray-600">Countries Explored</p>
            </div>
            <div>
              <div className="text-4xl text-[#40BFC1] mb-2">4.9★</div>
              <p className="text-gray-600">Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
