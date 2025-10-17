import { PiChatsThin } from "react-icons/pi";

const FAQ = () => {
  const wrapper = "wrapper padding";
  const heading =
    "text-white font-raleway font-bold text-[22px] xs:text-[32px]";
  const subheading =
    "text-white font-montserrat text-[14px] xs:text-[18px] mb-[20px]";
  const separator = "w-[200px] h-[2px] bg-green mx-auto my-[30px]";

  const card =
    "relative w-[250px] xxs:w-[270px] xs:w-[320px] h-[200px] xs:h-[300px] m-[15px] p-[20px] mx-auto text-center text-white bg-navy hover:bg-navyHover shadow-xl shadow-navyHover flex flex-col justify-center items-center border-green border-[2px]";
  const iconBg =
    "absolute h-[150px] xxs:h-[170px] xs:h-[250px] w-[150px] xxs:w-[170px] xs:w-[250px] left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] opacity-[3%]";
  // const iconSmall = "text-green w-[40px] h-[40px] mb-[10px] xs:mb-[20px]";
  const title =
    "font-raleway text-[14px] xs:text-[20px] font-semibold mb-[10px]";
  const desc = "font-raleway text-[12px] xs:text-[16px]";

const faqs = [
  {
    title: "Czy odbiór techniczny jest obowiązkowy?",
    desc: "Tak, jest on częścią procesu zakupu mieszkania od dewelopera, bez niego nie nastąpi formalne przekazanie nieruchomości.",
  },
  {
    title: "Kiedy odbywa się odbiór nieruchomości od dewelopera?",
    desc: "Odbiór ma miejsce po zakończeniu budowy i uzyskaniu pozwolenia na użytkowanie budynku.",
  },
  {
    title:
      "Czy odbiór techniczny mogę zrobić przed podpisaniem aktu notarialnego?",
    desc: "Tak – odbiór odbywa się zawsze przed aktem notarialnym. Dzięki temu masz pewność, że kupujesz mieszkanie zgodne z umową i wolne od wad.",
  },
  {
    title: "Czy mogę być obecny?",
    desc: "Tak, wręcz zalecamy, by klient uczestniczył w odbiorze razem z Nami.",
  },
  {
    title: "Czy muszę zabrać jakieś dokumenty na odbiór?",
    desc: "Najczęściej wystarczy dowód osobisty.",
  },
  {
    title: "Co sprawdzamy podczas odbioru?",
    desc: "Sprawdzamy wszystkie elementy nieruchomości począwszy od instalacji elektrycznej, wodno-kanalizacyjnej oraz centralnego ogrzewania, poprzez jakość wykończenia ścian, podłóg i sufitów, aż po drzwi i okna.",
  },
  {
    title: "Czy oferujemy raport lub dokumentację zdjęciową po odbiorze?",
    desc: "Tak, przygotowujemy protokół - listą wykrytych usterek, wraz ze zdjęciami. To dokument, który ułatwia egzekwowanie napraw od dewelopera.",
  },
  {
    title: "Ile czasu trwa taki odbiór?",
    desc: "Zwykle od 1 do 3 godzin, w zależności od wielkości nieruchomości i ilości usterek.",
  },
  {
    title: "Ile kosztuje odbiór techniczny z ekspertem?",
    desc: "Koszt zależy od lokalizacji i metrażu nieruchomości, można go obliczyć naszym kalkulatorem - szukaj 'oblicz koszt odbioru' na naszej stronie głównej.",
  },
  {
    title: "Ile czasu ma deweloper na usunięcie usterek?",
    desc: "Standardowo 30 dni od zgłoszenia. Jeśli nie da się tego zrobić w tym czasie, deweloper musi wskazać inny termin i przyczyny opóźnienia.",
  },
  {
    title: "Co jeśli deweloper nie usunie ich w terminie?",
    desc: "Masz prawo wezwać dewelopera ponownie do naprawy. W skrajnych przypadkach możesz zlecić usunięcie wad we własnym zakresie i obciążyć dewelopera kosztami.",
  },
  {
    title: "Co jeśli deweloper nie zgadza się z wykrytą usterką?",
    desc: "W takiej sytuacji warto powołać niezależnego rzeczoznawcę. Jego opinia może być podstawą do dalszych działań prawnych lub negocjacji.",
  },
  {
    title: "Co zrobić z wykrytą usterką w części wspólnej budynku?",
    desc: "Jak najszybciej zgłosić usterkę do administratora budynku, ponieważ jeżeli administrator odbierze budynek deweloper nie naprawi usterek.",
  },
  {
    title:
      "Jak wygląda rozliczenie za dodatkowe odbiory, jeśli deweloper nie naprawi wszystkiego od razu?",
    desc: "Dodatkowe odbiory są płatne 50% ceny początkowej.",
  },
  {
    title: "Dlaczego warto wziąć eksperta na odbiór?",
    desc: "Ekspert ma doświadczenie i odpowiednie narzędzia, dzięki którym łatwo wykryje usterki niewidoczne na pierwszy rzut oka.",
  },
];


  return (
    <div className="bg-navy">
      <div className="text-center pt-[50px] xs:pt-[80px]">
        <div className={`${wrapper} py-[50px] xs:py-[80px]`}>
          <p className={subheading}>FAQ</p>
          <h2 className={heading}>Najczęściej zadawane pytania</h2>
          <p className={`${subheading} mt-[10px]`}>Sprawdź zanim zapytasz!</p>
          <div className={separator} />
        </div>
      </div>
      <div className="pb-[100px] xs:pb-[200px]">
        <div className={`${wrapper} flex flex-wrap justify-center gap-[30px]`}>
          {faqs.map((faq, index) => (
            <div key={index} className={card}>
              <PiChatsThin className={iconBg} />
              {/* <PiChatsThin className={iconSmall} /> */}
              <h3 className={title}>{faq.title}</h3>
              <p className={desc}>{faq.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
