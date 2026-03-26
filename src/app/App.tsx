import { useEffect, useState } from "react";
import MainContent from "./components/MainContent";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Определяем активную секцию
      const sections = document.querySelectorAll("[data-section]");
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) {
          setActiveSection(section.getAttribute("data-section") || "");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(`[data-section="${sectionId}"]`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white min-h-screen relative overflow-x-hidden">
      {/* Фиксированная навигация */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-10 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => scrollToSection("about")}
              className="font-['Manrope',sans-serif] font-semibold text-[16px] tracking-[-0.16px] text-[#949ba8] hover:text-[#080c14] transition-colors cursor-pointer"
            >
              О нас
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="font-['Manrope',sans-serif] font-semibold text-[16px] tracking-[-0.16px] text-[#949ba8] hover:text-[#080c14] transition-colors cursor-pointer"
            >
              Услуги
            </button>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="font-['Manrope',sans-serif] font-semibold text-[16px] tracking-[-0.16px] text-[#949ba8] hover:text-[#080c14] transition-colors cursor-pointer"
            >
              Портфолио
            </button>

            <div className="flex gap-3 items-center">
              <div className="bg-white h-8 w-8 rounded-full flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path
                    d="M16 1.21205C18.5554 1.21205 20.7624 4.64653 21.7972 9.6196C21.8581 9.91255 22.0874 10.1418 22.3803 10.2028C27.3534 11.2376 30.7879 13.4445 30.7879 15.9999C30.7879 18.6379 27.128 20.9045 21.8937 21.8937C20.9045 27.1279 18.638 30.7878 16 30.7878C13.3621 30.7878 11.0955 27.1279 10.1063 21.8937C4.87203 20.9045 1.21212 18.6379 1.21212 15.9999C1.21212 13.362 4.87203 11.0954 10.1063 10.1062C11.0955 4.87196 13.3621 1.21205 16 1.21205Z"
                    fill="white"
                  />
                  <path
                    d="M21.8937 21.8937C20.9045 27.1279 18.638 30.7878 16 30.7878C13.3621 30.7878 11.0955 27.1279 10.1063 21.8937M21.8937 21.8937C27.128 20.9045 30.7879 18.6379 30.7879 15.9999C30.7879 13.4445 27.3534 11.2376 22.3803 10.2028C22.0874 10.1418 21.8581 9.91255 21.7972 9.6196C20.7624 4.64653 18.5554 1.21205 16 1.21205C13.3621 1.21205 11.0955 4.87196 10.1063 10.1062M21.8937 21.8937C20.088 22.2349 18.0949 22.4242 16 22.4242C13.9051 22.4242 11.912 22.2349 10.1063 21.8937M10.1063 10.1062C9.76499 11.9119 9.57576 13.9051 9.57576 15.9999C9.57576 18.0948 9.76499 20.0879 10.1063 21.8937M10.1063 10.1062C4.87203 11.0954 1.21212 13.362 1.21212 15.9999C1.21212 18.6379 4.87203 20.9045 10.1063 21.8937"
                    stroke="#080C14"
                    strokeWidth="1.98095"
                  />
                </svg>
              </div>
              <span className="font-['Manrope',sans-serif] font-semibold text-[16px] tracking-[-0.16px] text-[#080c14]">
                Luci Digital
              </span>
            </div>

            <button
              onClick={() => scrollToSection("compliance")}
              className="font-['Manrope',sans-serif] font-semibold text-[16px] tracking-[-0.16px] text-[#949ba8] hover:text-[#080c14] transition-colors cursor-pointer text-right"
            >
              Комплаенс
            </button>
            <button
              onClick={() => scrollToSection("contacts")}
              className="font-['Manrope',sans-serif] font-semibold text-[16px] tracking-[-0.16px] text-[#949ba8] hover:text-[#080c14] transition-colors cursor-pointer text-right"
            >
              Контакты
            </button>

            <div className="bg-[#f7f7f7] flex gap-2 items-center justify-center px-4 py-3 rounded-full">
              <div className="overflow-clip rounded-md w-[18px] h-[18px]">
                <div className="bg-white h-[5.538px] w-[18px]" />
                <div className="bg-[#335fff] h-[6.923px] w-[18px]" />
                <div className="bg-[#eb3838] h-[5.538px] w-[18px]" />
              </div>
              <p className="font-['Manrope',sans-serif] font-semibold text-[16px] tracking-[-0.16px] text-[#080c14]">
                Ru
              </p>
            </div>
          </div>
        </nav>
      </header>

      {/* Основной контент */}
      <main className="w-full">
        <MainContent />
      </main>

      {/* Кнопка "наверх" */}
      {isScrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 bg-[#a2f740] hover:bg-[#8fd930] p-4 rounded-full shadow-lg transition-all duration-300 z-50 hover:scale-110"
          aria-label="Наверх"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#080c14"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      )}
    </div>
  );
}