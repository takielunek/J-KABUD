
const CookiesPolicy = () => {
  const styles = {
    section: "my-[10px] xs:my-[20px]",
    header: "text-[20px] xs:text-[30px] font-semibold",
    subheading:
      "text-white font-montserrat text-[14px] xs:text-[18px] mb-[20px]",
    headerBox: "padding text-white font-raleway text-center py-[50px]",
    separator: "w-[200px] h-[2px] bg-green my-[30px] mx-auto",
    title:
      "text-[14px] xs:text-[16px] text-white font-montserrat font-semibold my-[5px]",
    paragraph: "text-[14px] text-white font-montserrat ml-[15px]",
    wrapper: "wrapper padding pb-[50px] xs:pb-[80px]",
  };

  const sections = [
    {
      title: "1. Czym są pliki cookies?",
      content: [
        "Cookies to niewielkie pliki tekstowe zapisywane na urządzeniu użytkownika podczas korzystania ze strony internetowej. Umożliwiają one prawidłowe funkcjonowanie serwisu i ułatwiają korzystanie ze strony.",
      ],
    },
    {
      title: "2. Jakie pliki cookies wykorzystujemy?",
      content: [
        "Strona www.j-kabud.pl korzysta wyłącznie z niezbędnych plików cookies, które zapewniają jej prawidłowe działanie.",
        "Nie stosujemy plików cookies w celach marketingowych ani analitycznych.",
      ],
    },
    {
      title: "3. Zarządzanie cookies",
      content: [
        "Użytkownik może w każdej chwili zmienić ustawienia swojej przeglądarki i usunąć pliki cookies lub zablokować ich zapisywanie.",
        "Wyłączenie obsługi cookies może jednak spowodować ograniczenia w korzystaniu z niektórych funkcji strony.",
      ],
    },
    {
      title: "4. Postanowienia końcowe",
      content: [
        "Korzystając ze strony www.j-kabud.pl użytkownik akceptuje zasady opisane w niniejszej Polityce Cookies.",
        "Administrator zastrzega sobie prawo do wprowadzenia zmian w Polityce Cookies.",
      ],
    },
  ];

  return (
    <div className="py-[80px] sm:py-[100px] bg-navy">
      <div className={styles.headerBox}>
        <p className={styles.subheading}>polityka cookies</p>
        <h1 className={styles.header}>Informacje o plikach cookies</h1>
        <div className={styles.separator} />
      </div>
      <div className={styles.wrapper}>
        {sections.map((section, index) => (
          <div key={index} className={styles.section}>
            <h2 className={styles.title}>{section.title}</h2>
            {section.content.map((text, i) => (
              <p key={i} className={styles.paragraph}>
                {text}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CookiesPolicy;
