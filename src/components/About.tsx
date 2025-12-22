import { Shield, Sparkles, Clock, Award } from "lucide-react";
import { Card } from "./ui/card";

export function About() {
  const features = [
    {
      icon: Shield,
      title: "Безопасност",
      description: "Ясни фарове означават по-добра видимост и безопасност на пътя"
    },
    {
      icon: Sparkles,
      title: "Професионално качество",
      description: "Използваме професионални продукти и техники за траен резултат"
    },
    {
      icon: Clock,
      title: "Бързо изпълнение",
      description: "Процедурата отнема 30-60 минути в зависимост от състоянието"
    },
    {
      icon: Award,
      title: "Гаранция",
      description: "Предлагаме гаранция за качество на извършената работа"
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black to-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Защо да изберете <span className="text-[#C9A14A]">нас?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Специализираме се в професионално възстановяване на автомобилни фарове. 
            Върнете оригиналния блясък и подобрете видимостта с нашата експертна услуга.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="p-6 bg-neutral-800 border-neutral-700 hover:border-[#C9A14A] transition-colors"
              >
                <div className="mb-4">
                  <div className="w-14 h-14 rounded-full bg-[#C9A14A]/10 flex items-center justify-center">
                    <Icon className="h-7 w-7 text-[#C9A14A]" />
                  </div>
                </div>
                <h3 className="text-xl mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
