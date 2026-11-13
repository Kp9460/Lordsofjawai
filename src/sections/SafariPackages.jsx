import { useEffect, useState } from "react";
import SafariCard from "../components/SafariCard";
import safaris from "../data/safaris";
import { apiUrl } from "../config/api";
import "./SafariPackages.css"

const API_URL = apiUrl("/api/safaris");

const SafariPackages = () => {
  const [prices, setPrices] = useState({});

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

  return (
    <section className="safari-packages">
      {/* Apna existing section heading yahan rakho */}

      <div className="safari-packages-grid">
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
    </section>
  );
};

export default SafariPackages;
