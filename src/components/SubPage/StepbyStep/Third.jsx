import { PiCheckThin } from "react-icons/pi";

const Third = () => {
  const subheading =
    "font-montserrat text-center text-[12px] xs:text-[16px] text-green";
  const heading = " text-center font-bold text-[14px] xs:text-[20px]";
  const separator = "w-[200px] h-[3px] bg-green mx-auto my-[10px] xs:my-[30px]";
  const icon = "text-green mx-auto mb-[10px] xs:mb-[30px]";

  return (
    <div>
      <PiCheckThin className={icon} size={50} />
      <p className={subheading}>krok 3</p>
      <h2 className={heading}>
        Podpisanie protokołu z odbioru technicznego nieruchomości
      </h2>
      <div className={separator} />

      <div className="flex flex-col gap-[20px] xs:gap-[50px] pt-[10px]">
        <p className="text-center">
          Podpisujemy protokół, dzięki czemu masz dokumentację zabezpieczającą
          Twoje interesy.
        </p>
        <p className="text-center xs:text-justify">
          Po przeprowadzeniu szczegółowej analizy stanu technicznego
          nieruchomości, sporządzany jest protokół techniczny. Dokument ten
          zawiera wykaz wszystkich zidentyfikowanych usterek, niezgodności oraz
          elementów wymagających poprawek lub naprawy ze strony dewelopera.
          Protokół podpisywany jest przez obie strony i stanowi podstawę do
          zgłoszenia roszczeń oraz rozpoczęcia napraw.
        </p>
        <p className="text-center text-green">
          Otrzymujesz szczegółowy protokół niezbędny do dalszych roszczeń.
        </p>
      </div>
    </div>
  );
};

export default Third;
