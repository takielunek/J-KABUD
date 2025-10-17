import { PiMagnifyingGlassThin } from "react-icons/pi";

const Second = () => {
  const subheading =
    "font-montserrat text-center text-[12px] xs:text-[16px] text-green";
  const heading = "text-center font-bold text-[14px] xs:text-[20px]";
  const separator = "w-[200px] h-[3px] bg-green mx-auto my-[10px] xs:my-[30px]";
  const icon = "text-green mx-auto mb-[10px] xs:mb-[30px]";

  return (
    <div>
      <PiMagnifyingGlassThin className={icon} size={50} />
      <p className={subheading}>krok 2</p>
      <h2 className={heading}>Odbiór techniczny nieruchomości</h2>
      <div className={separator} />
      <div className="flex flex-col gap-[20px] xs:gap-[50px] pt-[10px]">
        <p className="text-center">
          Dzięki miernikom i narzędziom budowlanym precyzyjnie oceniamy jakość
          wykonania Twojej nieruchomości.
        </p>

        <p className="text-center xs:text-justify">
          Inżynier dokładnie sprawdza wszystkie elementy nieruchomości –
          począwszy od instalacji elektrycznej, wodno-kanalizacyjnej oraz
          centralnego ogrzewania, poprzez jakość wykończenia ścian, podłóg i
          sufitów, aż po drzwi i okna. Weryfikuje poprawność wykonanych prac,
          ich zgodność ze standardem deweloperskim, warunkami technicznymi,
          normami oraz sztuką budowlaną.
        </p>
        <p className="text-center text-green">
          Nasze działania minimalizują ryzyko kosztownych poprawek w
          przyszłości!
        </p>
      </div>
    </div>
  );
};

export default Second;
