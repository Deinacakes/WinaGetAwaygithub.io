import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Countdown } from "./Countdown";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0E0554] pt-20">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0E0554]/95 via-[#0E0554]/80 to-transparent z-10"></div>
      
      {/* Background image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1628579976286-ee9c36fbfd4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHN1bnNldCUyMHBhbG18ZW58MXx8fHwxNzYxNjk2NTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Tropical beach sunset"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div className="text-white space-y-6">
            {/* Logo badges */}
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                <span className="text-[#40BFC1]">eat2explore</span>
              </div>
              <span className="text-white/60">×</span>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                <span className="text-[#F7D047]">Margaritaville</span>
              </div>
            </div>

            <h1 className="text-5xl lg:text-6xl text-white">
              Win a 4-Day Getaway to{" "}
              <span className="text-[#40BFC1]">Margaritaville</span>
            </h1>
            
            <p className="text-xl text-white/90 max-w-lg">
              Buy an Adult Edition cooking kit and enter for a chance to win a $3,000 vacation!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="bg-[#40BFC1] hover:bg-[#35a5a7] text-white rounded-full px-8 py-6 uppercase tracking-wide transition-all transform hover:scale-105 shadow-xl"
              >
                Shop Now to Enter
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-[#0E0554] rounded-full px-8 py-6 uppercase tracking-wide transition-all"
              >
                Learn More
              </Button>
            </div>

            <div className="pt-6">
              <p className="text-sm text-white/70 mb-4">
                Giveaway ends in:
              </p>
              <Countdown />
            </div>
          </div>

          {/* Right: Product/Lifestyle image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1665088127661-83aeff6104c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raW5nJTIwaW5ncmVkaWVudHMlMjBmcmVzaHxlbnwxfHx8fDE3NjE2MDk1NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Adult Edition Cooking Kit"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute top-4 right-4 bg-[#F7D047] text-[#0E0554] px-4 py-2 rounded-full">
                <span className="uppercase tracking-wide">New!</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#FAFAFA"/>
        </svg>
      </div>
    </section>
  );
}
