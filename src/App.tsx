import { useState } from "react";
import { RocketInterior } from "./components/RocketInterior";
import { PortfolioContent } from "./components/PortfolioContent";

export default function App() {
  const [showPortfolio, setShowPortfolio] = useState(false);

  return (
    <div className="w-full h-screen relative overflow-hidden bg-black">
      {!showPortfolio ? (
        <RocketInterior onTeleport={() => setShowPortfolio(true)} />
      ) : (
        <PortfolioContent onBack={() => setShowPortfolio(false)} />
      )}
    </div>
  );
}
