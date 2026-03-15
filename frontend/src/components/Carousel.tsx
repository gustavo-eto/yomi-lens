import { useState, useEffect } from "react";
import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";

const slides = [
  { kanji: "読", label: "Read Japanese with ease", image: banner1 },
  { kanji: "語", label: "Extract vocabulary from any PDF", image: banner2 },
  { kanji: "学", label: "Learn words in context", image: banner3 },
];

export function Carousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-60 rounded-xl overflow-hidden mb-8 bg-zinc-950">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-700 bg-contain bg-center bg-no-repeat ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          style={slide.image ? { backgroundImage: `url(${slide.image})` } : { background: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)" }}
        >
        </div>
      ))}

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === current ? "bg-white/90" : "bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
