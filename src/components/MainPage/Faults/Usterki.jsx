import {
  PiHouseSimpleThin,
  PiSquaresFourThin,
  PiStackThin,
  PiLightningThin,
  PiThermometerColdThin,
} from "react-icons/pi";

const Usterki = () => {
  const boxContainer = "flex flex-wrap justify-center wrapper";
  const box =
    "relative w-[250px] xxs:w-[270px] xs:w-[320px] h-[200px] xs:h-[300px] p-[20px] m-[15px] flex flex-col justify-center items-center border-green border-[2px] text-white hover:bg-navyHover text-center shadow-xl shadow-navyHover";
  const iconBg =
    "absolute h-[150px] xxs:h-[170px] xs:h-[250px] w-[150px] xxs:w-[170px] xs:w-[250px] left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] opacity-[3%]";
  const iconSmall = "text-green w-[40px] h-[40px] mb-[10px] xs:mb-[20px]";
  const title =
    "font-raleway text-[14px] xs:text-[20px] font-semibold mb-[10px]";
  const text = "font-raleway text-[11px] xs:text-[16px]";

  const usterki = [
    {
      title: "Stolarka okienna i drzwiowa",
      text: "Złe osadzenie, nieprawidłowy docisk i regulacja, uszkodzenia lub przerwy w uszczelkach, zarysowania, niekompletny montaż.",
      iconComponent: PiHouseSimpleThin,
    },
    {
      title: "Tynki",
      text: "Pęknięcia i odspojenia tynków, nadmierna wilgotność ścian, obecność grzyba lub wykwitów, nieprawidłowo wykonane kąty i płaszczyzny.",
      iconComponent: PiSquaresFourThin,
    },
    {
      title: "Wylewki",
      text: "Nierówności, brak dylatacji, pęknięcia, ubytki, zbyt cienka warstwa wylewki.",
      iconComponent: PiStackThin,
    },
    {
      title: "Instalacja elektryczna i niskoprądowa",
      text: "Rozmieszczenie niezgodne z projektem, brak napięcia, źle zarobione kable, nieciągłość instalacji internetowej (RJ45).",
      iconComponent: PiLightningThin,
    },
    {
      title: "Instalacja centralnego ogrzewania",
      text: "Uszkodzenia mechaniczne, zapowietrzenie grzejników, nieszczelne podejścia, brak obróbek wokół instalacji.",
      iconComponent: PiThermometerColdThin,
    },
  ];

  return (
    <div className={boxContainer}>
      {usterki.map((el, idx) => {
        const Icon = el.iconComponent;
        return (
          <div key={idx} className={box}>
            <Icon className={iconBg} />
            <Icon className={iconSmall} />
            <p className={title}>{el.title}</p>
            <p className={text}>{el.text}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Usterki;
