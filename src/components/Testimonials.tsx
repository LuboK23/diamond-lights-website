import { Card } from "./ui/card";
import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Георги Д.",
      location: "Пловдив",
      title: "Фаровете светят като нови, видимостта е много по-добра",
      text: "След пастирането разликата е огромна – вече виждам пътя много по-ясно, особено нощем. Колата изглежда поне 5 години по-млада.",
      rating: 5
    },
    {
      name: "Мария С.",
      location: "Марица, Пловдив",
      title: "Професионална работа и отлични резултати",
      text: "Фаровете ми бяха пожълтели и замъглени, но сега блестят перфектно. Чувствам се много по-сигурна зад волана, особено при дъждовно време.",
      rating: 5
    },
    {
      name: "Петър К.",
      location: "Тракия, Пловдив",
      title: "Бърза услуга и страхотен ефект",
      text: "Работата беше свършена за по-малко от час и резултатът надмина очакванията ми. Автомобилът ми изглежда много по-представително и светлините са значително по-ярки.",
      rating: 5
    },
    {
      name: "Николай В.",
      location: "Асеновград",
      title: "Отлично съотношение качество-цена",
      text: "Не очаквах чак такава промяна! Фаровете блестят като нови, а видимостта нощем е значително подобрена. Определено си заслужава.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-12 sm:py-16 md:py-20 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-white px-2">
            Отзиви от <span className="text-[#C9A14A]">клиенти</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto px-4">
            Вижте какво споделят нашите доволни клиенти за нашата работа
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="bg-neutral-900 border-neutral-700 p-5 sm:p-6 md:p-8 hover:border-[#C9A14A] transition-colors relative"
            >
              <Quote className="absolute top-4 right-4 h-8 w-8 sm:h-10 sm:w-10 text-[#C9A14A]/20" />
              
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#C9A14A]/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg sm:text-xl text-[#C9A14A]">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg text-white">{testimonial.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-400">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3 sm:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="h-4 w-4 sm:h-5 sm:w-5 text-[#C9A14A] fill-[#C9A14A]" 
                  />
                ))}
              </div>

              <h4 className="text-sm sm:text-base text-white mb-2 sm:mb-3">
                {testimonial.title}
              </h4>

              <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                {testimonial.text}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 text-center">
          <p className="text-sm sm:text-base text-gray-400 mb-4 px-4">
            Присъединете се към стотиците доволни клиенти, които възстановиха яснотата и блясъка на фаровете си
          </p>
        </div>
      </div>
    </section>
  );
}
