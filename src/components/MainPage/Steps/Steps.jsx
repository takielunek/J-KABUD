import {
  PiFileTextThin,
  PiMagnifyingGlassThin,
  PiCheckThin,
} from "react-icons/pi";
import { Link } from "react-router-dom";

const Steps = () => {
const subheading =
  "text-center font-montserrat text-[12px] xs:text-[16px] text-green";
  const title =
    "text-center text-[14px] xs:text-[20px] font-semibold mb-[10px] xs:mb-[20px]";
  const paragraph =
    "text-[12px] xs:text-[16px] pt-[10px]";
const box = "w-full font-raleway sm:text-justify";
const icon = "text-green mx-auto mb-[10px] xs:mb-[30px]"
    const mainSeparator = "w-[200px] h-[3px] bg-green mx-auto my-[30px]";
    const separator =
      "w-[200px] h-[3px] bg-green mx-auto my-[10px] xs:my-[30px]";
    const button =
      "inline-flex items-center gap-2 bg-green hover:bg-greenHover text-white text-[14px] xs:text-[18px] px-[35px] xs:px-[65px] py-[8px] xs:py-[12px]";

  const steps = [
    {
      icon: PiFileTextThin,
      subheading: "krok 1",
      title: "Analiza dokumentacji projektowej nieruchomości",
      text: "Inżynier dokładnie analizuje dokumentację projektową przekazaną przez klienta, w tym również wszelkie wprowadzone zmiany lokatorskie. Celem tej weryfikacji jest sprawdzenie zgodności realizacji inwestycji z projektem architektonicznym, standardem deweloperskim oraz obowiązującymi przepisami.",
    },
    {
      icon: PiMagnifyingGlassThin,
      subheading: "krok 2",
      title: "Odbiór techniczny nieruchomości deweloperskiej",
      text: "Inżynier dokładnie sprawdza wszystkie elementy nieruchomości – począwszy od instalacji elektrycznej, wodno-kanalizacyjnej oraz centralnego ogrzewania, poprzez jakość wykończenia ścian, podłóg i sufitów, aż po drzwi i okna. Weryfikuje poprawność wykonanych prac, ich zgodność ze standardem deweloperskim, warunkami technicznymi, normami oraz sztuką budowlaną.",
    },
    {
      icon: PiCheckThin,
      subheading: "krok 3",
      title: "Podpisanie protokołu z odbioru technicznego nieruchomości",
      text: "Po przeprowadzeniu szczegółowej analizy stanu technicznego nieruchomości, sporządzany jest protokół techniczny. Dokument ten zawiera wykaz wszystkich zidentyfikowanych usterek, niezgodności oraz elementów wymagających poprawek lub naprawy ze strony dewelopera.",
    },
  ];

  return (
    <div
      id="odbiory"
      className="padding py-[100px] xs:py-[200px] bg-navy text-center"
    >
      <div className="pb-[50px] xs:pb-[100px] text-white font-raleway">
        <p className="text-[20px] xs:text-[30px] font-semibold mb-[5px]">
          Krok po kroku
        </p>
        <p className="text-[14px] xs:text-[18px]">
          Jak wygląda odbiór techniczny? Sprawdź nas w praktyce!
        </p>
        <div className={mainSeparator} />
      </div>
      <div className="text-white flex flex-col xxl:flex-row gap-[80px] xs:gap-[100px] xxl:gap-[50px]">
        {steps.map((step, idx) => (
          <div key={idx} className="flex-1">
            <div className={`${box}`}>
              <step.icon className={icon} size={50} />
              <p className={subheading}>{step.subheading}</p>
              <p className={title}>{step.title}</p>
              <div className={separator} />
              <p className={paragraph}>{step.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-[50px] xs:mt-[100px]">
        <Link to="/krok-po-kroku" className={button}>
          Dowiedz się więcej
        </Link>
      </div>
    </div>
  );
};

export default Steps;
