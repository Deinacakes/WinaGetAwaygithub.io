import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Plane, Hotel, DollarSign, Palmtree } from "lucide-react";

export function PrizeDetails() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1697216563517-e48622ba218c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHJlc29ydCUyMHBvb2x8ZW58MXx8fHwxNzYxNTgwMjUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Tropical resort pool"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#40BFC1]/90 via-[#40BFC1]/85 to-[#0E0554]/90"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block bg-[#F7D047] text-[#0E0554] px-6 py-2 rounded-full mb-4 uppercase tracking-wide">
              Grand Prize
            </div>
            <h2 className="text-4xl lg:text-5xl text-white mb-4">
              Your Dream Vacation Awaits
            </h2>
            <p className="text-xl text-white/90">
              Escape to paradise with an unforgettable Margaritaville experience
            </p>
          </div>

          {/* Prize details card */}
          <div className="bg-white/98 backdrop-blur-md rounded-3xl p-8 lg:p-12 shadow-2xl border border-white/20">
            <div className="space-y-6">
              {/* Main prize */}
              <div className="flex items-start gap-4 pb-6 border-b border-gray-200">
                <div className="bg-[#40BFC1]/10 rounded-full p-3 flex-shrink-0">
                  <Palmtree className="w-8 h-8 text-[#40BFC1]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl lg:text-2xl text-[#0E0554] mb-2">
                    4-day / 3-night all-inclusive stay for two
                  </h3>
                  <p className="text-gray-600">Your choice of resort:</p>
                  <ul className="mt-3 space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#40BFC1] rounded-full"></span>
                      <span>Margaritaville Island Reserve Riviera Maya <span className="text-[#40BFC1]">(Adults Only)</span></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#40BFC1] rounded-full"></span>
                      <span>Margaritaville Island Reserve Riviera Cancun <span className="text-[#40BFC1]">(Family Friendly)</span></span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Airfare */}
              <div className="flex items-start gap-4 pb-6 border-b border-gray-200">
                <div className="bg-[#40BFC1]/10 rounded-full p-3 flex-shrink-0">
                  <Plane className="w-8 h-8 text-[#40BFC1]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl lg:text-2xl text-[#0E0554] mb-2">
                    Airfare credit up to $1,000
                  </h3>
                  <p className="text-gray-600">$500 per person to get you there and back</p>
                </div>
              </div>

              {/* Total value */}
              <div className="flex items-start gap-4">
                <div className="bg-[#F7D047]/20 rounded-full p-3 flex-shrink-0">
                  <DollarSign className="w-8 h-8 text-[#0E0554]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl lg:text-2xl text-[#0E0554] mb-2">
                    Total prize value: $3,000
                  </h3>
                  <p className="text-gray-600">Everything you need for the perfect getaway</p>
                </div>
              </div>
            </div>

            {/* Resort images */}
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              <div className="rounded-xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1567636788276-40a47795ba4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNvcnQlMjBtZXhpY298ZW58MXx8fHwxNzYxNjk2NTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Margaritaville Resort"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1628579976286-ee9c36fbfd4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHN1bnNldCUyMHBhbG18ZW58MXx8fHwxNzYxNjk2NTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Beach paradise"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
