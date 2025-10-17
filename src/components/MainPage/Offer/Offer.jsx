import {
  PiBuildingApartmentThin,
  PiHouseLineThin,
  PiCheckSquareThin,
  PiChecksThin,
} from "react-icons/pi";
import { Link } from "react-router-dom";

const Offer = () => {
  const style =
    "relative w-[250px] xxs:w-[270px] xs:w-[320px] h-[200px] xs:h-[300px] bg-navy hover:bg-navyHover text-white text-center border-2 border-green p-[20px] flex flex-col justify-center items-center m-[15px] shadow-xl shadow-navyHover gap-[15px]";
  const text = "text-white text-center font-raleway";
  const iconBg =
    "absolute h-[150px] xxs:h-[170px] xs:h-[250px] w-[150px] xxs:w-[170px] xs:w-[250px] left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] opacity-[3%]";
  const iconSmall = "text-green w-[50px] h-[50px] z-10";


  const offers = [
    {
      icon: PiBuildingApartmentThin,
      title: "Nieruchomość do 50 m²",
      price: "od 300 zł brutto",
      href: "#kontakt",
    },
    {
      icon: PiBuildingApartmentThin,
      title: "Nieruchomość do 100 m²",
      price: "od 400 zł brutto",
      href: "#kontakt",
    },
    {
      icon: PiBuildingApartmentThin,
      title: "Nieruchomość od 100 m²",
      price: "od 500 zł brutto",
      href: "#kontakt",
    },
    {
      icon: PiHouseLineThin,
      title: "Dom",
      price: "indywidualna wycena",
      href: "#kontakt",
    },
    {
      icon: PiCheckSquareThin,
      title: "Ponowny odbiór techniczny",
      price: "50% ceny standardowego odbioru",
      href: "#kontakt",
    },
    {
      icon: PiChecksThin,
      title: "Grupowy odbiór",
      price: "-15% / lokal",
      href: "#kontakt",
    },
  ];

  return (
    <div id="oferta" className="bg-navy padding py-[100px] xs:py-[200px]">
      <div className="wrapper">
        <p
          className={`${text} text-[20px] xs:text-[30px] font-semibold mb-0 sm:mb-[10px]`}
        >
          Oferta
        </p>
        <p className={`${text} text-[14px] xs:text-[18px]`}>
          Sprawdź czy wpisujemy się w Twoje standardy!
        </p>
        <div className="flex justify-center mt-[30px] mb-[50px] xs:mb-[100px]">
          <div className="w-[200px] h-[2px] bg-green"></div>
        </div>

        <div className="wrapper flex flex-wrap justify-center">
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <div key={index} className={style}>
                <Icon className={iconBg} />
                <Icon className={iconSmall} />
                <div>
                  <p className="text-[14px] xs:text-[20px] font-semibold">
                    {offer.title}
                  </p>
                  {offer.price && (
                    <p className="text-[11px] xs:text-[16px]">{offer.price}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-[50px] xs:mt-[80px]">
          <Link
            to="/kalkulator"
            className="inline-flex items-center gap-2 bg-green hover:bg-greenHover text-white text-[14px] xs:text-[18px] px-[35px] xs:px-[65px] py-[8px] xs:py-[12px]"
          >
            Oblicz koszt odbioru
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Offer;
