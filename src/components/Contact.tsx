import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { toast } from "sonner@2.0.3";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Съобщението е изпратено! Ще се свържем с вас скоро.");
    setFormData({ name: "", email: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Телефон",
      info: "+359 888 123 456",
      link: "tel:+359888123456"
    },
    {
      icon: Mail,
      title: "Имейл",
      info: "info@headlightpro.bg",
      link: "mailto:info@headlightpro.bg"
    },
    {
      icon: Instagram,
      title: "Instagram",
      info: "@diamond_lightspld",
      link: "https://www.instagram.com/diamond_lightspld/"
    },
    {
      icon: Facebook,
      title: "Facebook",
      info: "Diamond Lights PLD",
      link: "https://www.facebook.com/share/19vyQ7DdTd/?mibextid=wwXIfr"
    },
    {
      icon: Clock,
      title: "Работно време",
      info: "Пон-Съб: 09:00 - 18:00",
      link: null
    }
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-white px-2">
            Свържете се <span className="text-[#C9A14A]">с нас</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 px-4">
            Готови сме да отговорим на вашите въпроси и да ви помогнем
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Info & Map */}
          <div className="space-y-6 sm:space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card 
                    key={index}
                    className="p-4 sm:p-6 bg-neutral-900 border-neutral-700 hover:border-[#C9A14A] transition-colors"
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#C9A14A]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-[#C9A14A]" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-white mb-1 text-sm sm:text-base">{item.title}</h3>
                        {item.link ? (
                          <a 
                            href={item.link}
                            className="text-gray-400 hover:text-[#C9A14A] transition-colors text-xs sm:text-sm break-words"
                            target={item.link.startsWith('http') ? '_blank' : undefined}
                            rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                          >
                            {item.info}
                          </a>
                        ) : (
                          <p className="text-gray-400 text-xs sm:text-sm">{item.info}</p>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Google Maps */}
            <Card className="bg-neutral-900 border-neutral-700 overflow-hidden">
              <div className="p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-[#C9A14A]" />
                  <h3 className="text-base sm:text-xl text-white">Нашата локация</h3>
                </div>
                <p className="text-gray-400 mb-3 sm:mb-4 text-sm sm:text-base">
                  бул. "Цариградско шосе" 115, София 1000, България
                </p>
              </div>
              <div className="aspect-video bg-neutral-800 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2932.612087826994!2d23.377824315439567!3d42.67421487916524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40aa857de3b1eb6d%3A0x40c1c46161be8c0b!2z0YPQuy4g4oCe0KbQsNGA0LjQs9GA0LDQtNGB0LrQviDRiNC-0YHQteKAnCAxMTUsIDExODQg0KHQvtGE0LjRjw!5e0!3m2!1sbg!2sbg!4v1234567890123!5m2!1sbg!2sbg"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                ></iframe>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="bg-neutral-900 border-neutral-700 p-4 sm:p-6 md:p-8">
            <h3 className="text-xl sm:text-2xl text-white mb-4 sm:mb-6">Изпратете ни съобщение</h3>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <Label htmlFor="contact-name" className="text-white mb-2 block text-sm sm:text-base">
                  Вашето име *
                </Label>
                <Input
                  id="contact-name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-neutral-800 border-neutral-700 text-white"
                  placeholder="Иван Иванов"
                />
              </div>

              <div>
                <Label htmlFor="contact-email" className="text-white mb-2 block text-sm sm:text-base">
                  Имейл адрес *
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="bg-neutral-800 border-neutral-700 text-white"
                  placeholder="ivan@example.com"
                />
              </div>

              <div>
                <Label htmlFor="contact-message" className="text-white mb-2 block text-sm sm:text-base">
                  Вашето съобщение *
                </Label>
                <Textarea
                  id="contact-message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="bg-neutral-800 border-neutral-700 text-white"
                  placeholder="Напишете вашето съобщение тук..."
                  rows={6}
                />
              </div>

              <Button 
                type="submit"
                className="w-full bg-[#C9A14A] hover:bg-[#b8923d] text-black"
                size="lg"
              >
                <Send className="mr-2 h-5 w-5" />
                Изпрати съобщение
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}