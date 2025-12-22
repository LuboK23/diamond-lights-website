import { Instagram, Calendar, Facebook } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto w-full py-20">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 text-white leading-tight">
          Върнете Светлината на Вашите <span className="text-[#C9A14A]">Фарове</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-4 sm:mb-6">
          Професионално пастиране и полиране на автомобилни фарове
        </p>
        <p className="text-sm sm:text-base text-gray-400 mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
          Помътнели фарове намаляват видимостта и застрашават безопасността. 
          Възстановете яснотата и блясъка с нашата експертна услуга!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center max-w-2xl mx-auto">
          <Button 
            size="lg" 
            className="bg-[#C9A14A] hover:bg-[#b8923d] text-black px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto"
            onClick={() => scrollToSection('booking')}
          >
            <Calendar className="mr-2 h-5 w-5 flex-shrink-0" />
            Запиши час сега
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-[#C9A14A] text-[#C9A14A] hover:bg-[#C9A14A] hover:text-black px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto"
            onClick={() => window.open('https://www.instagram.com/diamond_lightspld/', '_blank')}
          >
            <Instagram className="mr-2 h-5 w-5 flex-shrink-0" />
            Виж нашата работа
          </Button>
        </div>
        
        <div className="flex justify-center items-center mt-6">
          <a 
            href="https://www.facebook.com/share/19vyQ7DdTd/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#C9A14A] transition-colors flex items-center gap-2 text-sm sm:text-base"
          >
            <Facebook className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
            <span className="text-center">Последвай ни във Facebook</span>
          </a>
        </div>
      </div>
    </section>
  );
}