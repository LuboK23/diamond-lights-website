import { Instagram, Heart, MessageCircle, ExternalLink, Facebook } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function InstagramFeed() {
  const posts = [
    {
      image: "https://i.imgur.com/C9hz9rn.jpeg",
      likes: 245,
      comments: 18,
      caption: "⚠️ Замърсените фарове намаляват светлината с до 50%. 🚨 Това е опасно и може да доведе до глоба. ✨ Решението? Пастиране и керамично покритие."
    },
    {
      image: "https://i.imgur.com/1msC68J.jpeg",
      likes: 189,
      comments: 12,
      caption: "🚘 Замъглени фарове? Забравете за тях! 💡 С нашето професионално полиране възстановяваме не само блясъка, но и безопасността ви на пътя."
    },
    {
      image: "https://i.imgur.com/ybxUbEC.jpeg",
      likes: 312,
      comments: 24,
      caption: "🚘 С времето фаровете губят блясък, пожълтяват и замъгляват видимостта. 💡 С професионално пастиране връщаме ясната визия и луксозния вид на всяка кола."
    },
    {
      image: "https://i.imgur.com/8szXaWN.jpeg",
      likes: 156,
      comments: 9,
      caption: "Замъглените фарове не само развалят външния вид на колата, но и създават опасност на пътя. Вижте колко по-ясно светят фаровете след професионално почистване! 💎✨"
    }
  ];

  return (
    <section id="instagram" className="py-12 sm:py-16 md:py-20 px-4 bg-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4 px-2">
            <Instagram className="h-8 w-8 sm:h-10 sm:w-10 text-[#C9A14A] flex-shrink-0" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white">
              Следете ни в <span className="text-[#C9A14A]">Социалните мрежи</span>
            </h2>
          </div>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-6 px-4">
            Следете ни за ежедневни актуализации, специални оферти и още преобразявания
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white w-full sm:w-auto"
              onClick={() => window.open('https://www.instagram.com/diamond_lightspld/', '_blank')}
            >
              <Instagram className="mr-2 h-5 w-5 flex-shrink-0" />
              Последвай ни в Instagram
            </Button>
            <Button 
              size="lg"
              className="bg-[#1877F2] hover:bg-[#166FE5] text-white w-full sm:w-auto"
              onClick={() => window.open('https://www.facebook.com/share/19vyQ7DdTd/?mibextid=wwXIfr', '_blank')}
            >
              <Facebook className="mr-2 h-5 w-5 flex-shrink-0" />
              Последвай ни във Facebook
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {posts.map((post, index) => (
            <Card 
              key={index}
              className="bg-neutral-800 border-neutral-700 overflow-hidden group cursor-pointer hover:border-[#C9A14A] transition-colors"
              onClick={() => window.open('https://www.instagram.com/diamond_lightspld/', '_blank')}
            >
              <div className="relative aspect-square overflow-hidden">
                <ImageWithFallback 
                  src={post.image}
                  alt={`Instagram post ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-4 sm:gap-6 text-white">
                    <div className="flex items-center gap-2">
                      <Heart className="h-5 w-5 sm:h-6 sm:w-6 fill-white" />
                      <span className="text-sm sm:text-base">{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
                      <span className="text-sm sm:text-base">{post.comments}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-3 sm:p-4">
                <p className="text-xs sm:text-sm text-gray-300 line-clamp-2">{post.caption}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 text-center">
          <Button 
            variant="outline"
            className="border-[#C9A14A] text-[#C9A14A] hover:bg-[#C9A14A] hover:text-black w-full sm:w-auto"
            onClick={() => window.open('https://www.instagram.com/diamond_lightspld/', '_blank')}
          >
            Виж всички публикации
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}