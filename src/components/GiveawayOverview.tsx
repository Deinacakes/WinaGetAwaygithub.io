import { ImageWithFallback } from "./figma/ImageWithFallback";

export function GiveawayOverview() {
  return (
    <section className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-[#F7D047]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-[#40BFC1]/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Product imagery */}
          <div className="grid grid-cols-2 gap-4 lg:order-1">
            <div className="col-span-2 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1665088127661-83aeff6104c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwaW5ncmVkaWVudHMlMjBmcmVzaHxlbnwxfHx8fDE3NjE2MDk1NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Adult Edition Kit Ingredients"
                className="w-full h-72 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-1 duration-300">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1641834992266-0524e539220a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZm9vZCUyMHBsYXRlZHxlbnwxfHx8fDE3NjE2OTY1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Plated dish"
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-[#40BFC1] to-[#35a5a7] flex items-center justify-center transform hover:-translate-y-1 transition-all duration-300">
              <div className="text-center text-white p-6">
                <div className="text-4xl mb-2">🍽️</div>
                <p className="text-sm">Adult Edition</p>
              </div>
            </div>
          </div>

          {/* Right: Text content */}
          <div className="space-y-6 lg:order-2">
            <div className="inline-block bg-[#40BFC1]/10 text-[#40BFC1] px-4 py-2 rounded-full text-sm uppercase tracking-wide mb-2">
              New Launch
            </div>
            <h2 className="text-4xl lg:text-5xl text-[#0E0554] leading-tight">
              Introducing Our New <span className="text-[#40BFC1]">Adult Edition</span> — and Your Chance to Escape
            </h2>
            
            <p className="text-lg text-gray-700">
              Say hello to our new Adult Edition cooking kits, made for grown-up taste buds and global flavor explorers.
            </p>
            
            <p className="text-lg text-gray-700">
              Between <span className="text-[#40BFC1]">October 21 and November 30</span>, every purchase enters you to win a dream Margaritaville vacation.
            </p>

            <div className="pt-4 space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-[#40BFC1]/10 rounded-full p-2 mt-1">
                  <svg className="w-5 h-5 text-[#40BFC1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#0E0554]">Global Flavors</h3>
                  <p className="text-gray-600">Explore authentic recipes from around the world</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-[#40BFC1]/10 rounded-full p-2 mt-1">
                  <svg className="w-5 h-5 text-[#40BFC1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#0E0554]">Premium Ingredients</h3>
                  <p className="text-gray-600">Curated spices and ingredients delivered to your door</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-[#40BFC1]/10 rounded-full p-2 mt-1">
                  <svg className="w-5 h-5 text-[#40BFC1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#0E0554]">Easy to Follow</h3>
                  <p className="text-gray-600">Step-by-step instructions for culinary success</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
