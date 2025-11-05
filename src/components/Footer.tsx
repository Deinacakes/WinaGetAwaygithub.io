import { Facebook, Instagram, Twitter, Mail } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="bg-[#0E0554] text-white">
      {/* Legal section */}
      <div className="bg-[#0E0554]/50 py-6 border-t border-white/10">
        <div className="container mx-auto px-6">
          <p className="text-sm text-white/70 text-center">
            Open to U.S. residents 18+. Giveaway ends November 30, 2025. No purchase necessary.{" "}
            <a href="#" className="text-[#40BFC1] hover:underline">
              Alternate entry method
            </a>
            {" "}and{" "}
            <a href="#" className="text-[#40BFC1] hover:underline">
              official rules
            </a>
            {" "}available. Winner will be notified via email.
          </p>
        </div>
      </div>

      {/* Main footer */}
      <div className="py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Logo */}
            <div>
              <h3 className="text-2xl text-[#40BFC1] mb-2">eat2explore</h3>
              <p className="text-white/70 text-sm">
                Explore the world through food
              </p>
            </div>

            {/* Navigation */}
            <nav className="flex flex-wrap justify-center gap-6">
              <a href="#" className="text-white/80 hover:text-[#40BFC1] transition-colors">
                Home
              </a>
              <a href="#" className="text-white/80 hover:text-[#40BFC1] transition-colors">
                Shop
              </a>
              <a href="#" className="text-white/80 hover:text-[#40BFC1] transition-colors">
                About
              </a>
              <a href="#" className="text-white/80 hover:text-[#40BFC1] transition-colors">
                Contact
              </a>
              <a href="#" className="text-white/80 hover:text-[#40BFC1] transition-colors">
                Rules
              </a>
            </nav>

            {/* Social media */}
            <div className="flex justify-center md:justify-end gap-4">
              <a 
                href="#" 
                className="bg-white/10 hover:bg-[#40BFC1] rounded-full p-2 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 hover:bg-[#40BFC1] rounded-full p-2 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 hover:bg-[#40BFC1] rounded-full p-2 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Newsletter signup */}
          <div className="max-w-md mx-auto mt-12 text-center">
            <h4 className="text-lg mb-4">Join our foodie community!</h4>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-lg"
              />
              <Button className="bg-[#40BFC1] hover:bg-[#35a5a7] text-white rounded-lg whitespace-nowrap">
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6">
        <div className="container mx-auto px-6">
          <p className="text-center text-white/60 text-sm">
            © 2025 eat2explore. All rights reserved. A partnership with Margaritaville.
          </p>
        </div>
      </div>
    </footer>
  );
}
