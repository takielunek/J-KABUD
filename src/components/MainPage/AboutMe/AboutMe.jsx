import { FaSquareFull } from "react-icons/fa";

const AboutMe = () => {
  const text = "font-raleway text-[14px] xs:text-[18px]";
const square = "h-[7px] xs:h-[12px] w-[7px] xs:w-[12px] text-green mt-[7px] hidden sm:block";

    const documents = [
      "W trakcie odbiorów wykorzystuję swoje doświadczenie, wiedzę techniczną oraz profesjonalny sprzęt.",
      "Dzięki spostrzegawczości i perfekcjonizmowi wykrywam usterki, zanim staną się kosztownym problemem.",
      "Każdy odbiór traktuję indywidualnie - z pełnym zaangażowaniem i dbałością o szczegóły.",
    ];

  return (
    <div className="wrapper padding py-[100px] xs:py-[200px]">
      <div className="text-center">
        <p
          className={`${text} text-[20px] xs:text-[30px] font-bold mb-0 sm:mb-[10px]`}
        >
          O mnie
        </p>
        <p className={`${text}`}>
          Wykrywam usterki, zanim staną się kosztownym problemem!
        </p>
        <div className="flex justify-center mt-[30px] mb-[50px] xs:mb-[100px]">
          <div className="w-[200px] h-[2px] bg-green"></div>
        </div>
      </div>
      <div className="flex flex-col-reverse xl:flex-row-reverse gap-[50px] xxl:gap-[100px]">
        <div
          className={`${text} flex flex-col justify-end gap-[20px] text-center sm:text-justify`}
        >
          <p>
            <span className="font-bold ">Cześć!</span> Nazywam się
            <span className="text-green font-bold text-[20px] xs:text-[30px] ml-[5px] block sm:inline">
              Karolina Anna Jesionek
            </span>
          </p>
          <p>
            Na co dzień pracuję jako{" "}
            <span className="font-bold ">inżynier budowy</span> oraz
            <span className="font-bold">
              {" "}
              specjalista ds. odbiorów technicznych nieruchomości deweloperskich
            </span>
            .
          </p>
          <p>
            Studiowałam budownictwo na Politechnice Lubelskiej, Uczelni
            Techniczno-Handlowej w Warszawie, a obecnie kontynuuję naukę na
            Politechnice Świętokrzyskiej.
          </p>
          {documents.map((doc, index) => (
            <p className="flex gap-[10px]" key={index}>
              <FaSquareFull className={square} />
              {doc}
            </p>
          ))}
          <p>
            Jeżeli zależy Tobie na rzetelnym i profesjonalnym wsparciu przy
            odbiorze nieruchomości chętnie w tym pomogę!
          </p>
        </div>
        <div className="flex justify-around xl:justify-start">
          <img
            src="/me.jpg"
            alt=""
            className="w-full max-w-[600px] xl:max-w-[1000px] h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
