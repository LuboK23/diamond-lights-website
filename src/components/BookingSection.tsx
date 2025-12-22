import { useState } from "react";
import { Calendar, Clock, User, Mail, Phone, Car, MessageSquare } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Calendar as CalendarComponent } from "./ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { toast } from "sonner@2.0.3";

export function BookingSection() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    carModel: "",
    service: "",
    time: "",
    notes: ""
  });

  const timeSlots = [
    "09:00", "10:00", "11:00", "12:00", 
    "13:00", "14:00", "15:00", "16:00", "17:00"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date) {
      toast.error("Моля, изберете дата");
      return;
    }

    if (!formData.time) {
      toast.error("Моля, изберете час");
      return;
    }

    // В реална среда тук би се изпратила заявка към сървър
    toast.success("Успешно запазен час! Ще получите потвърждение по имейл.");
    
    // Reset form
    setDate(undefined);
    setFormData({
      name: "",
      email: "",
      phone: "",
      carModel: "",
      service: "",
      time: "",
      notes: ""
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="booking" className="py-12 sm:py-16 md:py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-white px-2">
            Запиши <span className="text-[#C9A14A]">час</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-3xl mx-auto px-4">
            Изберете удобна дата и час за вас. Ще получите потвърждение по имейл в рамките на 2 часа.
          </p>
        </div>

        <Card className="bg-neutral-900 border-neutral-700 p-4 sm:p-6 md:p-8">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Calendar Section */}
              <div>
                <Label className="text-white mb-3 sm:mb-4 block text-base sm:text-lg">Изберете дата</Label>
                <div className="flex justify-center bg-neutral-800 rounded-lg p-3 sm:p-4">
                  <CalendarComponent
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date() || date.getDay() === 0}
                    className="rounded-md"
                  />
                </div>
                
                <div className="mt-4 sm:mt-6">
                  <Label htmlFor="time" className="text-white mb-2 block text-sm sm:text-base">
                    <Clock className="inline h-4 w-4 mr-2" />
                    Изберете час
                  </Label>
                  <Select value={formData.time} onValueChange={(value) => handleInputChange('time', value)}>
                    <SelectTrigger className="bg-neutral-800 border-neutral-700 text-white">
                      <SelectValue placeholder="Избери час" />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-800 border-neutral-700">
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time} className="text-white">
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Form Section */}
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <Label htmlFor="name" className="text-white mb-2 block text-sm sm:text-base">
                    <User className="inline h-4 w-4 mr-2" />
                    Име и фамилия *
                  </Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="bg-neutral-800 border-neutral-700 text-white"
                    placeholder="Иван Иванов"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-white mb-2 block text-sm sm:text-base">
                    <Phone className="inline h-4 w-4 mr-2" />
                    Телефон *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="bg-neutral-800 border-neutral-700 text-white"
                    placeholder="+359 888 123 456"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-white mb-2 block text-sm sm:text-base">
                    <Mail className="inline h-4 w-4 mr-2" />
                    Имейл *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="bg-neutral-800 border-neutral-700 text-white"
                    placeholder="ivan@example.com"
                  />
                </div>

                <div>
                  <Label htmlFor="car" className="text-white mb-2 block text-sm sm:text-base">
                    <Car className="inline h-4 w-4 mr-2" />
                    Марка и модел на автомобил *
                  </Label>
                  <Input
                    id="car"
                    required
                    value={formData.carModel}
                    onChange={(e) => handleInputChange('carModel', e.target.value)}
                    className="bg-neutral-800 border-neutral-700 text-white"
                    placeholder="BMW X5 2015"
                  />
                </div>

                <div>
                  <Label htmlFor="service" className="text-white mb-2 block text-sm sm:text-base">
                    Избери пакет *
                  </Label>
                  <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                    <SelectTrigger className="bg-neutral-800 border-neutral-700 text-white">
                      <SelectValue placeholder="Изберете пакет" />
                    </SelectTrigger>
                    <SelectContent className="bg-neutral-800 border-neutral-700">
                      <SelectItem value="basic" className="text-white">Базов пакет - 80 лв</SelectItem>
                      <SelectItem value="premium" className="text-white">Премиум пакет - 120 лв</SelectItem>
                      <SelectItem value="mobile" className="text-white">Мобилен пакет - 150 лв</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="notes" className="text-white mb-2 block text-sm sm:text-base">
                    <MessageSquare className="inline h-4 w-4 mr-2" />
                    Допълнителни бележки
                  </Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    className="bg-neutral-800 border-neutral-700 text-white"
                    placeholder="Споделете допълнителна информация..."
                    rows={3}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 flex justify-center">
              <Button 
                type="submit"
                size="lg"
                className="bg-[#C9A14A] hover:bg-[#b8923d] text-black px-8 sm:px-12 py-5 sm:py-6 w-full sm:w-auto"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Потвърди резервация
              </Button>
            </div>
          </form>
        </Card>

        <div className="mt-6 sm:mt-8 text-center text-gray-400 px-4">
          <p className="text-xs sm:text-sm md:text-base">
            Работно време: Понеделник - Събота, 09:00 - 18:00 ч. | 
            За спешни случаи: <a href="tel:+359888123456" className="text-[#C9A14A] hover:underline">+359 888 123 456</a>
          </p>
        </div>
      </div>
    </section>
  );
}