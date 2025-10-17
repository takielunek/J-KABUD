import {
  PiClipboardTextThin,
  PiHandshakeThin,
  PiWalletThin,
} from "react-icons/pi";

const WorthBoxes = () => {
  const boxContainer =
    "flex flex-wrap justify-center wrapper padding pb-[100px] xs:pb-[200px]";
  const box =
    "relative w-[250px] xxs:w-[270px] xs:w-[320px] h-[200px] xs:h-[300px] p-[20px] m-[15px] flex flex-col justify-center items-center border-green border-[2px] text-black bg-white hover:bg-whiteHover text-center shadow-xl shadow-whiteHover";
  const iconBg =
    "absolute h-[150px] xxs:h-[170px] xs:h-[250px] w-[150px] xxs:w-[170px] xs:w-[250px] left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] opacity-[5%] text-grey";
  const iconSmall =
    "text-green w-[40px] h-[40px] mb-[10px] xs:mb-[20px] relative z-10";
  const title =
    "font-raleway text-[14px] xs:text-[18px] font-semibold mb-[10px] relative z-10";
  const text = "font-raleway text-[12px] xs:text-[16px] relative z-10";

  const worths = [
    {
      title: "Twoje bezpieczeństwo",
      text: "Masz prawo wymagać jakości od dewelopera.",
      iconComponent: PiHandshakeThin,
    },
    {
      title: "Oszczędność na wykończeniu",
      text: "Koszty wykończenia pomniejszone o naprawę ujawnionych usterek.",
      iconComponent: PiWalletThin,
    },
    {
      title: "Szczegółowy protokół",
      text: "Z dokumentacją do dalszych roszczeń.",
      iconComponent: PiClipboardTextThin,
    },
  ];

  return (
    <div className={boxContainer}>
      {worths.map((worth, idx) => {
        const Icon = worth.iconComponent;
        return (
          <div key={idx} className={box}>
            <Icon className={iconBg} />
            <Icon className={iconSmall} />
            <p className={title}>{worth.title}</p>
            <p className={text}>{worth.text}</p>
          </div>
        );
      })}
    </div>
  );
};

export default WorthBoxes;
