import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Check } from "lucide-react";

export function Services() {
  const services = [
    {
      name: "Базов пакет",
      price: "80 лв",
      description: "Идеален за леко помътнели фарове",
      features: [
        "Почистване и подготовка",
        "Пастиране с професионални продукти",
        "Полиране до блясък",
        "Базова UV защита"
      ]
    },
    {
      name: "Премиум пакет",
      price: "120 лв",
      popular: true,
      description: "Най-популярният избор за дълготраен ефект",
      features: [
        "Всичко от базовия пакет",
        "Дълбоко почистване",
        "Многостъпково полиране",
        "UV защитно покритие",
        "6 месеца гаранция"
      ]
    },
    {
      name: "Мобилен пакет",
      price: "150 лв",
      description: "Удобство на Вашата локация",
      features: [
        "Извършваме услугата при Вас",
        "Професионално оборудване",
        "Пастиране и полиране",
        "UV защитно покритие",
        "6 месеца гаранция",
        "София и региона"
      ]
    }
  ];

  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 px-4 bg-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-white px-2">
            Услуги и <span className="text-[#C9A14A]">Цени</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto px-4">
            Изберете пакет, който отговаря на вашите нужди. Всички цени са за двата фара.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <Card 
              key={index}
              className={`p-6 sm:p-8 relative ${
                service.popular 
                  ? 'bg-[#C9A14A]/10 border-[#C9A14A] border-2' 
                  : 'bg-neutral-800 border-neutral-700'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#C9A14A] text-black px-3 sm:px-4 py-1 rounded-full text-sm">
                    Най-популярен
                  </span>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl mb-2 text-white">{service.name}</h3>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-3xl sm:text-4xl text-[#C9A14A]">{service.price}</span>
                </div>
                <p className="text-sm sm:text-base text-gray-400">{service.description}</p>
              </div>

              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-2 text-sm sm:text-base text-gray-300">
                    <Check className="h-5 w-5 text-[#C9A14A] mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full ${
                  service.popular
                    ? 'bg-[#C9A14A] hover:bg-[#b8923d] text-black'
                    : 'bg-neutral-700 hover:bg-neutral-600 text-white'
                }`}
                onClick={scrollToBooking}
              >
                Избери пакет
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 text-center px-4">
          <p className="text-sm sm:text-base text-gray-400">
            Цените са ориентировъчни. За силно повредени фарове може да е необходима допълнителна обработка.
          </p>
        </div>
      </div>
    </section>
  );
}