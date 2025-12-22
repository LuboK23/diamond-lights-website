import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export function FloatingBookButton() {
  const handleViberClick = () => {
    // Viber линк - заменете номера с вашия реален телефонен номер
    // Формат: viber://chat?number=%2B359XXXXXXXXX
    const phoneNumber = "+359888123456";
    const viberUrl = `viber://chat?number=${encodeURIComponent(phoneNumber)}`;
    window.open(viberUrl, '_blank');
  };

  return (
    <Button
      onClick={handleViberClick}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#7360F2] hover:bg-[#6350d8] text-white shadow-2xl hover:shadow-[#7360F2]/50 transition-all duration-300 hover:scale-110 flex items-center justify-center p-0"
      aria-label="Запиши час в Viber"
    >
      <div className="relative">
        <MessageCircle className="h-6 w-6 md:h-7 md:w-7 fill-white" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#C9A14A] rounded-full animate-pulse"></span>
      </div>
    </Button>
  );
}
