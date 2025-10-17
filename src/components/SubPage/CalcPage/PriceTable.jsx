import React, { useState } from "react";
import DistanceCalculator from "./DistanceCalculator";
import "./PriceTable.css";

const priceTable = [
  { m2: 0, price: 0 },
  { m2: 10, price: 300 },
  { m2: 20, price: 300 },
  { m2: 30, price: 350 },
  { m2: 40, price: 400 },
  { m2: 50, price: 400 },
  { m2: 60, price: 400 },
  { m2: 70, price: 450 },
  { m2: 80, price: 450 },
  { m2: 90, price: 500 },
  { m2: 100, price: 550 },
  { m2: 110, price: 600 },
  { m2: 120, price: 625 },
  { m2: 130, price: 650 },
  { m2: 140, price: 675 },
  { m2: 150, price: 700 },
  { m2: 160, price: 740 },
  { m2: 170, price: 780 },
  { m2: 180, price: 820 },
  { m2: 190, price: 860 },
  { m2: 200, price: 900 },
  { m2: 210, price: 940 },
  { m2: 220, price: 980 },
  { m2: 230, price: 1020 },
  { m2: 240, price: 1060 },
  { m2: 250, price: 1100 },
  { m2: 260, price: 1140 },
  { m2: 270, price: 1180 },
  { m2: 280, price: 1220 },
  { m2: 290, price: 1260 },
  { m2: 300, price: 1300 },
];

function interpolatePrice(m2, table) {
  const sorted = [...table].sort((a, b) => a.m2 - b.m2);
  if (m2 <= sorted[0].m2) return sorted[0].price;
  if (m2 >= sorted[sorted.length - 1].m2)
    return sorted[sorted.length - 1].price;

  for (let i = 0; i < sorted.length - 1; i++) {
    const lower = sorted[i];
    const upper = sorted[i + 1];
    if (m2 >= lower.m2 && m2 <= upper.m2) {
      const ratio = (m2 - lower.m2) / (upper.m2 - lower.m2);
      return lower.price + ratio * (upper.price - lower.price);
    }
  }
  return 0;
}

const PriceTable = () => {
  const wrapper = "wrapper px-[30px] xs:px-[60px]";
  const container1 = "flex justify-around";
  const container = "text-white font-raleway mt-[50px] xs:mt-[100px]";
  const title = "text-[20px] xs:text-[30px] font-semibold";
  const subheading =
    "font-montserrat text-[14px] xs:text-[18px] mb-[20px]";
  const input =
    "text-navy text-[14px] xs:text-[16px] font-montserrat w-[100px] px-[10px] py-[6px] mx-[10px] my-[5px] border-[2px] border-green focus:outline-none";
  const options = "flex flex-wrap gap-[10px] md:gap-[20px] my-[10px]";
  const section = "text-[14px] xs:text-[16px] mt-[50px]";
  const note = "text-[12px] xs:text-[14px]";
  const total =
    "mt-[50px] font-raleway font-semibold text-[20px] xs:text-[22px] text-green";

  const [m2, setM2] = useState();
  const [addons, setAddons] = useState({
    parking: false,
    storage: false,
    thermal: false,
  });
  const [propertyType, setPropertyType] = useState("nieruchomosc");
  const [travelCost, setTravelCost] = useState(0);
  const [receptionType, setReceptionType] = useState("pierwszy"); // nowy stan

  const addonPrices = {
    parking: 50,
    storage: 50,
    thermal: 100,
  };

  const propertyTypePrices = {
    nieruchomosc: 0,
    dom: 100,
    blizniak: 50,
    szeregowiec: 50,
  };

  const basePrice = interpolatePrice(m2, priceTable);
  const addonTotal = Object.entries(addons).reduce(
    (sum, [key, val]) => (val ? sum + addonPrices[key] : sum),
    0
  );

  let multiplier = 1;
  if (receptionType === "ponowny") multiplier = 0.5;
  if (receptionType === "grupowy") multiplier = 0.85;

  const totalPrice =
    (basePrice + addonTotal + propertyTypePrices[propertyType] + travelCost) *
    multiplier;

  const handleDistanceChange = (km, cost) => {
    setTravelCost(cost);
  };

  return (
    <div className={`${container1} ${wrapper}`}>
      <div className={`${container}`}>
        <div className="text-center text-white">
          <p className={subheading}>kalkulator</p>
          <h2 className={`${title}`}>Kalkulator odbioru technicznego</h2>
          <p className={`${subheading} mt-[10px]`}>Odbiór dopasowany do Twoich potrzeb!</p>
        </div>
        <div className="flex justify-center mt-[30px] mb-[50px]">
          <div className="w-[200px] h-[2px] bg-green"></div>
        </div>

        <div className={`${section}`}>
          <h4>Wybierz:</h4>
          <div className={`${options}`}>
            {[
              { key: "pierwszy", label: "Odbiór techniczny" },
              { key: "ponowny", label: "Ponowny odbiór techniczny (-50 %)" },
              { key: "grupowy", label: "Grupowy odbiór techniczny (-15 %)" },
            ].map(({ key, label }) => (
              <button
                key={key}
                className={`option-button ${
                  receptionType === key ? "active" : ""
                }`}
                onClick={() => setReceptionType(key)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={`${section}`}>
          Wprowadź powierzchnię nieruchomości:{" "}
          <input
            className={`${input}`}
            type="number"
            placeholder="0"
            value={m2 || ""}
            onChange={(e) => {
              const val = e.target.value;
              if (val.length <= 3) setM2(parseFloat(val));
            }}
          />{" "}
          m²
        </div>

        <div className={`${section}`}>
          <h4>Wybierz rodzaj nieruchomości:</h4>
          <div className={`${options}`}>
            {[
              { key: "nieruchomosc", label: "Mieszkanie (+0 zł)" },
              { key: "dom", label: "Dom (+100 zł)" },
              { key: "blizniak", label: "Bliźniak (+50 zł)" },
              { key: "szeregowiec", label: "Szeregowiec (+50 zł)" },
            ].map(({ key, label }) => (
              <button
                key={key}
                className={`option-button ${
                  propertyType === key ? "active" : ""
                }`}
                onClick={() => setPropertyType(key)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className={`${section}`}>
          <h4>Dodatkowo:</h4>
          <div className={`${options}`}>
            {[
              { key: "parking", label: "Miejsce postojowe (+50 zł)" },
              { key: "storage", label: "Komórka lokatorska (+50 zł)" },
            ].map(({ key, label }) => (
              <button
                key={key}
                className={`option-button ${addons[key] ? "active" : ""}`}
                onClick={() =>
                  setAddons((prev) => ({ ...prev, [key]: !prev[key] }))
                }
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
          <p className={`${note}`}>
            UWAGA: miejsce postojowe i komórka lokatorska dotyczą mieszkania
          </p>
        </div>

        <DistanceCalculator onDistanceChange={handleDistanceChange} />

        <div className={`${total}`}>
          Całkowita kwota do zapłaty:{" "}
          <span className="font-montserrat mx-[4px]">
            {totalPrice.toFixed(2)} zł
          </span>{" "}
          brutto
        </div>
      </div>
    </div>
  );
};

export default PriceTable;
