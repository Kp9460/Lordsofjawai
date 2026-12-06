import { useEffect, useRef, useState } from "react";
import SafariCard from "../components/SafariCard";
import safaris from "../data/safaris";
import { apiUrl } from "../config/api";
import "./SafariPackages.css"

const API_URL = apiUrl("/api/safaris");

const SafariPackages = () => {
  const [prices, setPrices] = useState({});
  const [activeIndex, setActiveIndex] = useState(0);
  const gridRef = useRef(null);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch prices");
        }

        const priceMap = {};

        data.safaris.forEach((safari) => {
          priceMap[safari.name] = safari.price;
        });

        setPrices(priceMap);
      } catch (error) {
        console.error("Safari price error:", error.message);
      }
    };

    fetchPrices();
  }, []);

  const handlePackagesScroll = () => {
    const grid = gridRef.current;
    const firstCard = grid?.firstElementChild;
    if (!grid || !firstCard) return;

    const gap = Number.parseFloat(getComputedStyle(grid).columnGap) || 0;
    const cardStep = firstCard.getBoundingClientRect().width + gap;
    setActiveIndex(Math.min(safaris.length - 1, Math.round(grid.scrollLeft / cardStep)));
  };

  const scrollToPackage = (index) => {
    const grid = gridRef.current;
    const card = grid?.children[index];
    if (!grid || !card) return;

    const left = card.getBoundingClientRect().left - grid.getBoundingClientRect().left + grid.scrollLeft;
    grid.scrollTo({ left, behavior: "smooth" });
    setActiveIndex(index);
  };

  return (
    <section className="safari-packages" id="safaris">
      {/* Apna existing section heading yahan rakho */}

      <div
        className="safari-packages-grid"
        ref={gridRef}
        onScroll={handlePackagesScroll}
        aria-label="Safari packages"
      >
        {safaris.map((safari) => (
          <SafariCard
            key={safari.id}
            safari={{
              ...safari,
              price: prices[safari.title] ?? safari.price,
            }}
          />
        ))}
      </div>

      <div className="safari-package-dots" role="group" aria-label="Choose a safari package">
        {safaris.map((safari, index) => (
          <button
            key={safari.id}
            type="button"
            className={`safari-package-dot${activeIndex === index ? " active" : ""}`}
            aria-label={`Show ${safari.title}`}
            aria-current={activeIndex === index ? "true" : undefined}
            onClick={() => scrollToPackage(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default SafariPackages;
