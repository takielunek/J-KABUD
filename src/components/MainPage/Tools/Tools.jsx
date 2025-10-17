import {
  PiRulerThin,
  PiCubeThin,
  PiWaveSineThin,
  PiDropThin,
  PiLightningThin,
  PiCpuThin,
  PiWindThin,
  PiCrosshairThin,
  PiStackThin,
  PiWaveSquareThin,
} from "react-icons/pi";

const Tools = () => {
  const boxContainer = "flex flex-wrap justify-center wrapper";
  const box =
    "relative w-[250px] xxs:w-[270px] xs:w-[320px] h-[200px] xs:h-[300px] p-[20px] m-[15px] flex flex-col justify-center items-center border-green border-[2px] text-black hover:bg-whiteHover text-center shadow-xl shadow-whiteHover";
  const iconBg =
    "absolute h-[150px] xxs:h-[170px] xs:h-[250px] w-[150px] xxs:w-[170px] xs:w-[250px] left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] opacity-[3%]";
  const iconSmall = "text-green w-[40px] h-[40px] mb-[10px] xs:mb-[20px]";
  const title =
    "font-raleway text-[14px] xs:text-[20px] font-semibold mb-[10px]";
  const text = "font-raleway text-[11px] xs:text-[16px]";

  const tools = [
    {
      title: "Łata kontrolna 2 m",
      text: "Umożliwia pomiar odchyłek od płaszczyzny poziomej lub pionowej na dużych powierzchniach.",
      iconComponent: PiRulerThin,
    },
    {
      title: "Kątownica budowlana",
      text: "Służy do sprawdzania kątów prostych w pomieszczeniach.",
      iconComponent: PiCubeThin,
    },
    {
      title: "Szczelinomierz",
      text: "Pozwala na zmierzenie szerokości szczelin.",
      iconComponent: PiWaveSineThin,
    },
    {
      title: "Miernik wilgotności",
      text: "Umożliwia kontrolę wilgotności tynków.",
      iconComponent: PiDropThin,
    },
    {
      title: "Miernik napięcia",
      text: "Służy do weryfikacji obecności napięcia w gniazdkach.",
      iconComponent: PiLightningThin,
    },
    {
      title: "Tester RJ45",
      text: "Sprawdza ciągłość przewodów internetowych.",
      iconComponent: PiCpuThin,
    },
    {
      title: "Anemometr",
      text: "Miernik prędkości powietrza – do kontroli wentylacji grawitacyjnej i mechanicznej.",
      iconComponent: PiWindThin,
    },
    {
      title: "Dalmierz laserowy",
      text: "Umożliwia precyzyjny pomiar odległości, wysokości oraz powierzchni pomieszczeń.",
      iconComponent: PiCrosshairThin,
    },
    {
      title: "Kamera termowizyjna",
      text: "Pozwala na wykrywanie różnic temperatur na powierzchniach.",
      iconComponent: PiStackThin,
    },
    {
      title: "Detektor odspojeń tynku",
      text: "Umożliwia lokalizację miejsc, w których tynk nie przylega prawidłowo do podłoża - odspaja się.",
      iconComponent: PiWaveSquareThin,
    },
  ];

  return (
    <div className={boxContainer}>
      {tools.map((tool, idx) => {
        const Icon = tool.iconComponent;
        return (
          <div key={idx} className={box}>
            <Icon className={iconBg} />
            <Icon className={iconSmall} />
            <p className={title}>{tool.title}</p>
            <p className={text}>{tool.text}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Tools;
