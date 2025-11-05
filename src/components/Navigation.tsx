import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="text-2xl text-[#40BFC1]">eat2explore</span>
            <span className="text-gray-400">×</span>
            <span className="text-lg text-[#F7D047]">Margaritaville</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('overview')}
              className="text-gray-700 hover:text-[#40BFC1] transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('prize')}
              className="text-gray-700 hover:text-[#40BFC1] transition-colors"
            >
              Prize
            </button>
            <button 
              onClick={() => scrollToSection('how-to-enter')}
              className="text-gray-700 hover:text-[#40BFC1] transition-colors"
            >
              How to Enter
            </button>
            <button 
              onClick={() => scrollToSection('shop')}
              className="text-gray-700 hover:text-[#40BFC1] transition-colors"
            >
              Shop
            </button>
            <Button 
              size="sm"
              className="bg-[#40BFC1] hover:bg-[#35a5a7] text-white rounded-full px-6"
            >
              Enter Now
            </Button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => scrollToSection('overview')}
                className="text-gray-700 hover:text-[#40BFC1] transition-colors text-left"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('prize')}
                className="text-gray-700 hover:text-[#40BFC1] transition-colors text-left"
              >
                Prize
              </button>
              <button 
                onClick={() => scrollToSection('how-to-enter')}
                className="text-gray-700 hover:text-[#40BFC1] transition-colors text-left"
              >
                How to Enter
              </button>
              <button 
                onClick={() => scrollToSection('shop')}
                className="text-gray-700 hover:text-[#40BFC1] transition-colors text-left"
              >
                Shop
              </button>
              <Button 
                size="sm"
                className="bg-[#40BFC1] hover:bg-[#35a5a7] text-white rounded-full"
              >
                Enter Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
