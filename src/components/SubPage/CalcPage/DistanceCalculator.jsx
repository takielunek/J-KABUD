import React, { useState } from "react";

const DistanceCalculator = ({ onDistanceChange }) => {
  const button =
    "text-[14px] xs:text-[16px] px-[15px] py-[6px] border-2 border-green focus:outline-none";

  const [clientAddress, setClientAddress] = useState("");
  const [distanceKm, setDistanceKm] = useState(0);
  const [travelCost, setTravelCost] = useState(0);
  const [error, setError] = useState("");

  const homeCoords = [20.8663, 51.1132]; // Skarżysko-Kamienna
  const travelCostPerKm = 1.5;

  async function fetchDistance() {
    if (!clientAddress) return;

    try {
      const geoRes = await fetch(
        `https://api.openrouteservice.org/geocode/search?api_key=eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjUwYmQ5NjQ3OGZmZTQyYTRiZWJlZTA2MDBjYjlkYTQyIiwiaCI6Im11cm11cjY0In0=&text=${encodeURIComponent(
          clientAddress
        )}`
      );
      const geoData = await geoRes.json();

      if (!geoData.features || geoData.features.length === 0) {
        setError("Nie znaleziono adresu.");
        return;
      }

      const [lon, lat] = geoData.features[0].geometry.coordinates;

      const routeRes = await fetch(
        `https://api.openrouteservice.org/v2/directions/driving-car?api_key=eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjUwYmQ5NjQ3OGZmZTQyYTRiZWJlZTA2MDBjYjlkYTQyIiwiaCI6Im11cm11cjY0In0=`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            coordinates: [homeCoords, [lon, lat]],
          }),
        }
      );

      const routeData = await routeRes.json();

      if (routeData.routes && routeData.routes[0]) {
        const km = routeData.routes[0].summary.distance / 1000;
        const cost = Math.round(km * travelCostPerKm * 100) / 100;
        setDistanceKm(km.toFixed(1));
        setTravelCost(cost);
        setError("");
        if (onDistanceChange) onDistanceChange(km, cost);
      } else {
        setError("Nie udało się obliczyć trasy.");
      }
    } catch (err) {
      console.error(err);
      setError("Błąd połączenia z serwerem.");
    }
  }

  return (
    <div className="text-white font-raleway mt-[50px]">
      <h4 className="text-[14px] xs:text-[16px]">
        Podaj adres nieruchomości (dojazd):
      </h4>
      <div className="flex flex-wrap gap-[10px] md:gap-[20px] my-[10px]">
        <input
          className={`${button} text-navy font-montserrat w-[100%] max-w-[506px]`}
          type="text"
          placeholder="np. Kielce, ul. Budowlana 9"
          value={clientAddress}
          onChange={(e) => setClientAddress(e.target.value)}
        />
        <button
          className={`${button} bg-green hover:bg-greenHover hover:border-greenHover`}
          onClick={fetchDistance}
          type="button"
        >
          Oblicz odległość
        </button>
      </div>

      <p className="text-[14px] xs:text-[16px] font-raleway">
        Dojazd: <span className="font-montserrat">{distanceKm} km</span> (+
        <span className="font-montserrat">{travelCost}</span> zł)
      </p>

      {error && (
        <p className="text-red-500 text-[12px] xs:text-[14px] mt-[5px]">
          {error}
        </p>
      )}
    </div>
  );
};

export default DistanceCalculator;
