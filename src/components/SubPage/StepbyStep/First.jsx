import { PiFileTextThin } from "react-icons/pi";
import { FaSquareFull } from "react-icons/fa";

const First = () => {
  const subheading =
    "font-montserrat text-center text-[12px] xs:text-[16px] text-green";
  const heading = "text-center font-bold text-[14px] xs:text-[20px]";
  const separator = "w-[200px] h-[3px] bg-green mx-auto my-[10px] xs:my-[30px]";
const icon = "text-green mx-auto mb-[10px] xs:mb-[30px]";
  const square = "h-[7px] xs:h-[10px] w-[7px] xs:w-[10px] text-green";
  const docs = "flex items-center gap-[10px]";

  const documents = [
    "Rzut nieruchomości / rzut architektoniczny",
    "Standard deweloperski",
    "Rzut instalacji elektrycznej",
    "Rzut instalacji wodno-kanalizacyjnej ",
    "Rzut instalacji centralnego ogrzewania ",
    "Rzut instalacji wentylacyjnej ",
    "Zmiany aranżacyjne / lokatorskie ",
  ];

  return (
    <div>
      <PiFileTextThin className={icon} size={50} />
      <p className={subheading}>krok 1</p>
      <h2 className={heading}>
        Analiza dokumentacji projektowej nieruchomości
      </h2>
      <div className={separator} />
      <div className="flex flex-col gap-[20px] xs:gap-[50px] pt-[10px]">
        <p className="text-center">
          Zapoznajemy się z dokumentacją projektową Twojej nieruchomości, aby
          dokładnie przygotować się do odbioru technicznego.{" "}
        </p>
        <p className="text-center xs:text-justify">
          Inżynier dokładnie analizuje dokumentację projektową przekazaną przez
          klienta, w tym również wszelkie wprowadzone zmiany lokatorskie. Celem
          tej weryfikacji jest sprawdzenie zgodności realizacji inwestycji z
          projektem architektonicznym, standardem deweloperskim oraz
          obowiązującymi przepisami.
        </p>

        <div>
          <p className="mb-[20px]">Klient przekazuje:</p>
          {documents.map((doc, index) => (
            <p className={docs} key={index}>
              <FaSquareFull className={square} />
              {doc}
            </p>
          ))}
        </div>
        <p className="text-center text-green">
          Identyfikujemy również ewentualne odstępstwa i nieprawidłowości, które
          mogą mieć wpływ na jakość i bezpieczeństwo użytkowania nieruchomości.
        </p>
      </div>
    </div>
  );
};

export default First;
