import {
  PiNotePencilThin,
  PiEnvelopeOpenThin,
  PiCheckCircleThin,
  PiClockCountdownThin,
} from "react-icons/pi";

const GoodToKnow = () => {
  const boxContainer = "flex flex-wrap justify-center wrapper";
  const box =
    "relative w-[250px] xxs:w-[270px] xs:w-[320px] h-[200px] xs:h-[300px] p-[20px] m-[15px] flex flex-col justify-center items-center border-green border-[2px] text-white hover:bg-navyHover text-center shadow-xl shadow-navyHover";
  const iconBg =
    "absolute h-[150px] xxs:h-[170px] xs:h-[250px] w-[150px] xxs:w-[170px] xs:w-[250px] left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] opacity-[3%]";
  const iconSmall = "text-green w-[40px] h-[40px] mb-[10px] xs:mb-[20px]";
  const title = " text-[14px] xs:text-[20px] font-semibold mb-[10px]";
  const paragraph = " text-[12px] xs:text-[16px]";

  const facts = [
    {
      icon: PiNotePencilThin,
      title: "Odpowiedź dewelopera",
      text: (
        <>
          <span className="font-semibold">Deweloper ma 14 dni</span> na
          ustosunkowanie się do zgłoszonych usterek.
        </>
      ),
    },
    {
      icon: PiEnvelopeOpenThin,
      title: "Brak odpowiedzi",
      text: (
        <>
          <span className="font-semibold">Brak pisemnej odpowiedzi</span> w
          terminie oznacza{" "}
          <span className="font-semibold">tzw. cichą zgodę</span> na usunięcie
          wszystkich usterek.
        </>
      ),
    },
    {
      icon: PiCheckCircleThin,
      title: "Czas na naprawę",
      text: (
        <>
          Deweloper ma obowiązek naprawić usterki w{" "}
          <span className="font-semibold">ciągu 30 dni</span> od odbioru.
        </>
      ),
    },
    {
      icon: PiClockCountdownThin,
      title: "Wyjątkowe sytuacje",
      text: (
        <>
          <span className="font-semibold">W szczególnych przypadkach</span>{" "}
          termin może się <span className="font-semibold">wydłużyć</span>, np. z
          powodu oczekiwania na produkcję elementów.
        </>
      ),
    },
  ];

  return (
    <div>
      <div className="mt-[100px] xs:mt-[200px] text-center flex flex-col gap-[20px]">
        <p className="font-semibold text-[14px] xs:text-[20px]">
          Warto wiedzieć:
        </p>
        <p>
          Ustawa z dnia 20.05.2021 r. o ochronie praw nabywcy lokalu
          mieszkalnego lub domu jednorodzinnego:
        </p>

        <div className={boxContainer}>
          {facts.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className={box}>
                <Icon className={iconBg} />
                <Icon className={iconSmall} />
                <p className={title}>{item.title}</p>
                <p className={paragraph}>{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GoodToKnow;
