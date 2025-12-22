import { Instagram, Facebook, Mail, Phone } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <h3 className="text-xl sm:text-2xl mb-3 sm:mb-4 text-[#C9A14A]">HeadLight Pro</h3>
            <p className="text-gray-400 mb-3 sm:mb-4 text-sm sm:text-base">
              Професионално пастиране и полиране на автомобилни фарове в София
            </p>
            <div className="flex gap-3">
              <a 
                href="https://www.instagram.com/diamond_lightspld/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-800 hover:bg-[#C9A14A] flex items-center justify-center transition-colors group"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-gray-400 group-hover:text-black" />
              </a>
              <a 
                href="https://www.facebook.com/share/19vyQ7DdTd/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-800 hover:bg-[#C9A14A] flex items-center justify-center transition-colors group"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-gray-400 group-hover:text-black" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-3 sm:mb-4 text-sm sm:text-base">Бързи връзки</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-[#C9A14A] transition-colors text-sm"
                >
                  Услуги и цени
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('gallery')}
                  className="text-gray-400 hover:text-[#C9A14A] transition-colors text-sm"
                >
                  Галерия
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('booking')}
                  className="text-gray-400 hover:text-[#C9A14A] transition-colors text-sm"
                >
                  Запиши час
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('faq')}
                  className="text-gray-400 hover:text-[#C9A14A] transition-colors text-sm"
                >
                  Въпроси
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white mb-3 sm:mb-4 text-sm sm:text-base">Услуги</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Базов пакет</li>
              <li>Премиум пакет</li>
              <li>Мобилен пакет</li>
              <li>UV защита</li>
              <li>Керамично покритие</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white mb-3 sm:mb-4 text-sm sm:text-base">Контакти</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-[#C9A14A] mt-0.5 flex-shrink-0" />
                <a href="tel:+359888123456" className="hover:text-[#C9A14A] transition-colors">
                  +359 888 123 456
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-[#C9A14A] mt-0.5 flex-shrink-0" />
                <a href="mailto:info@headlightpro.bg" className="hover:text-[#C9A14A] transition-colors break-words">
                  info@headlightpro.bg
                </a>
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <Instagram className="h-4 w-4 sm:h-5 sm:w-5 text-[#C9A14A] mt-0.5 flex-shrink-0" />
                <a href="https://www.instagram.com/diamond_lightspld/" target="_blank" rel="noopener noreferrer" className="hover:text-[#C9A14A] transition-colors break-words">
                  @diamond_lightspld
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-6 sm:pt-8 text-center text-gray-400">
          <p className="text-xs sm:text-sm">© {currentYear} HeadLight Pro. Всички права запазени.</p>
          <p className="mt-2 text-xs sm:text-sm">
            Професионално пастиране и полиране на фарове | София, България
          </p>
        </div>
      </div>
    </footer>
  );
}