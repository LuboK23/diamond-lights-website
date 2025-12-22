import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryItems = [
    {
      before: "https://i.imgur.com/bdrufIL.jpeg",
      after: "https://i.imgur.com/C9hz9rn.jpeg",
      title: "Проект #1",
      description: "⚠️ Замърсените фарове намаляват светлината с до 50%. 🚨 Това е опасно и може да доведе до глоба. ✨ Решението? Пастиране и керамично покритие."
    },
    {
      before: "https://i.imgur.com/K7u30zW.jpeg",
      after: "https://i.imgur.com/1msC68J.jpeg",
      title: "Проект #2",
      description: "🚘 Замъглени фарове? Забравете за тях! 💡 С нашето професионално полиране възстановяваме не само блясъка, но и безопасността ви на пътя."
    },
    {
      before: "https://i.imgur.com/RbW2F4n.jpeg",
      after: "https://i.imgur.com/ybxUbEC.jpeg",
      title: "Проект #3",
      description: "🚘 С времето фаровете губят блясък, пожълтяват и замъгляват видимостта. 💡 С професионално пастиране връщаме ясната визия и луксозния вид на всяка кола."
    },
    {
      before: "https://i.imgur.com/XKOJaWq.jpeg",
      after: "https://i.imgur.com/8szXaWN.jpeg",
      title: "Проект #4",
      description: "Замъглените фарове не само развалят външния вид на колата, но и създават опасност на пътя. Вижте колко по-ясно светят фаровете след професионално почистване и възстановяване! Ако и ти искаш такъв резултат – възползвай се от специалното ни предложение за пълно химическо възстановяване на фарове!"
    },
    {
      before: "https://i.imgur.com/ogI4cAG.jpeg",
      after: "https://i.imgur.com/k6jvOCd.jpeg",
      title: "Проект #5",
      description: "Before ➜ After: Възстановяване на фарове за по-ясна светлина и по-свеж вид на автомобила. Процес: прецизно шлайфане, машинно полиране и защитно запечатване за дълготраен ефект."
    },
    {
      before: "https://i.imgur.com/4fLWXq0.jpeg",
      after: "https://i.imgur.com/dwPkeg1.jpeg",
      title: "Проект #6",
      description: "Разликата е огромна! Полираните фарове не само изглеждат като нови, но и дават по-добра видимост и безопасност на пътя."
    }
  ];

  return (
    <section id="gallery" className="py-12 sm:py-16 md:py-20 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-white px-2">
            Нашата <span className="text-[#C9A14A]">Работа</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto px-4">
            Вижте реални резултати от нашите услуги. Всяко превъплъщение е доказателство за нашия професионализъм.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {galleryItems.map((item, index) => (
            <div 
              key={index}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(index)}
            >
              <div className="relative overflow-hidden rounded-lg bg-neutral-900">
                <div className="grid grid-cols-2">
                  <div className="relative aspect-square">
                    <ImageWithFallback 
                      src={item.before}
                      alt={`${item.title} - Преди`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-red-600 text-white text-xs">Преди</Badge>
                    </div>
                  </div>
                  <div className="relative aspect-square">
                    <ImageWithFallback 
                      src={item.after}
                      alt={`${item.title} - След`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-[#C9A14A] text-black text-xs">След</Badge>
                    </div>
                  </div>
                </div>
                
                <div className="p-3 sm:p-4 bg-neutral-800 group-hover:bg-neutral-700 transition-colors">
                  <h3 className="text-sm sm:text-base text-white mb-1">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-400 line-clamp-2">{item.description}</p>
                </div>

                <div className="absolute inset-0 bg-[#C9A14A]/0 group-hover:bg-[#C9A14A]/10 transition-colors pointer-events-none" />
              </div>
            </div>
          ))}
        </div>

        <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-[95vw] sm:max-w-4xl bg-neutral-900 border-neutral-700 p-4 sm:p-6">
            {selectedImage !== null && (
              <div>
                <DialogTitle className="text-xl sm:text-2xl text-white mb-2 sm:mb-4">
                  {galleryItems[selectedImage].title}
                </DialogTitle>
                <DialogDescription className="text-sm sm:text-base text-gray-400 mb-4">
                  {galleryItems[selectedImage].description}
                </DialogDescription>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="relative">
                    <ImageWithFallback 
                      src={galleryItems[selectedImage].before}
                      alt="Преди"
                      className="w-full h-auto rounded"
                    />
                    <Badge className="absolute top-2 left-2 bg-red-600 text-white">Преди</Badge>
                  </div>
                  <div className="relative">
                    <ImageWithFallback 
                      src={galleryItems[selectedImage].after}
                      alt="След"
                      className="w-full h-auto rounded"
                    />
                    <Badge className="absolute top-2 right-2 bg-[#C9A14A] text-black">След</Badge>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}