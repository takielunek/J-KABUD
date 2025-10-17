import { FaSquareFull } from "react-icons/fa";

const Regulations = () => {
  const styles = {
    section: "my-[10px] xs:my-[20px]",
    header: "font-bold text-[22px] xs:text-[32px]",
    subheading:
      "text-white font-montserrat text-[14px] xs:text-[18px] mb-[20px]",
    headerBox: "padding text-white font-raleway text-center py-[50px]",
    separator: "w-[200px] h-[2px] bg-green mx-auto my-[30px]",
    title:
      "text-[14px] xs:text-[16px] text-white font-montserrat font-semibold my-[5px]",
    paragraph: "text-[14px] text-white font-montserrat ml-[15px]",
    bulletContainer: "my-[10px] space-y-[4px] ml-[15px]",
    bulletWrapper: "flex items-start",
    bulletIcon:
      "text-green mt-[6px] xs:mt-[4px] mr-[10px] xs:mr-[15px] h-[7px] xs:h-[8px] w-[7px] xs:w-[8px] shrink-0",
    wrapper: "wrapper padding pb-[50px] xs:pb-[80px]",
  };

  const regulationsData = [
    {
      title: "1. Postanowienia ogólne",
      content: [
        "1.1. Właścicielem strony internetowej www.j-kabud.pl jest firma J-KA BUD, prowadzona przez Karolinę Jesionek.",
        "1.2. Kontakt z firmą możliwy jest pod numerem tel. 737 161 885 lub e-mailem: biuro@j-kabud.pl.",
        "1.3. Regulamin określa zasady korzystania ze strony oraz przedstawia ogólne warunki świadczenia usług.",
      ],
    },
    {
      title: "2. Zakres świadczonych usług",
      content: [
        "2.1. J-KA BUD świadczy usługi odbioru technicznego nieruchomości (mieszkań i domów) od deweloperów.",
        "2.2. Usługi polegają na:",
        {
          list: [
            "sprawdzeniu zgodności wykonania z dokumentacją projektową,",
            "weryfikacji stanu technicznego zgodnie z normami budowlanymi,",
            "sporządzeniu protokołu odbioru technicznego.",
          ],
        },
        "2.3. Usługi są realizowane na podstawie indywidualnie zawieranej umowy.",
      ],
    },
    {
      title: "3. Formularz kontaktowy",
      content: [
        "3.1. Strona umożliwia wysłanie zapytania za pomocą formularza kontaktowego.",
        "3.2. Wysłanie formularza nie oznacza zawarcia umowy.",
        "3.3. Dane osobowe przetwarzane są zgodnie z Polityką Prywatności.",
      ],
    },
    {
      title: "4. Prawa autorskie",
      content: [
        "4.1. Wszelkie materiały umieszczone na stronie, w tym treści, zdjęcia, grafiki i logo, są chronione prawem autorskim.",
        "4.2. Ich kopiowanie lub wykorzystywanie bez zgody właściciela jest zabronione.",
      ],
    },
    {
      title: "5. Odpowiedzialność",
      content: [
        "5.1. Firma J-KA BUD nie ponosi odpowiedzialności za decyzje podjęte przez użytkowników na podstawie treści zamieszczonych na stronie.",
        "5.2. Informacje zawarte na stronie mają charakter poglądowy i nie stanowią oferty w rozumieniu Kodeksu cywilnego.",
      ],
    },
    {
      title: "6. Zmiany regulaminu",
      content: [
        "6.1. Firma J-KA BUD zastrzega sobie prawo do zmiany niniejszego regulaminu.",
        "6.2. Zmiany obowiązują od momentu opublikowania ich na stronie internetowej.",
      ],
    },
  ];

  return (
    <div className="py-[80px] sm:py-[100px] bg-navy">
      <div className={styles.headerBox}>
        <p className={styles.subheading}>regulamin</p>
        <h2 className={styles.header}>
          Regulamin korzystania ze strony internetowej
        </h2>
        <div className={styles.separator} />
      </div>
      <div className={styles.wrapper}>
        {regulationsData.map((section, idx) => (
          <div key={idx} className={styles.section}>
            <h2 className={styles.title}>{section.title}</h2>
            <div>
              {section.content.map((item, i) =>
                typeof item === "string" ? (
                  <p key={i} className={styles.paragraph}>
                    {item}
                  </p>
                ) : (
                  <div key={i} className={styles.bulletContainer}>
                    {item.list?.map((point, j) => (
                      <div key={j} className={styles.bulletWrapper}>
                        <FaSquareFull className={styles.bulletIcon} />
                        <span className="text-[14px] font-montserrat text-white leading-tight">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Regulations;
