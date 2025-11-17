import { useState } from "react";
import { PiFileTextThin } from "react-icons/pi";

const documents = [
  {
    title: "Umowa",
    image: "/umowa-str1.jpg",
    fullPages: ["/umowa-str1.jpg", "/umowa-str2.jpg"],
    iconComponent: PiFileTextThin,
  },
  {
    title: "Regulamin",
    image: "/regulamin-str1.jpg",
    fullPages: ["/regulamin-str1.jpg", "/regulamin-str2.jpg"],
    iconComponent: PiFileTextThin,
  },
  {
    title: "Informator",
    image: "/info-str1.jpg",
    fullPages: ["/info-str1.jpg", "/info-str2.jpg"],
    iconComponent: PiFileTextThin,
  },
  {
    title: "Lista kontrolna",
    image: "/checklist-str1.jpg",
    fullPages: [
      "/checklist-str1.jpg",
      "/checklist-str2.jpg",
      "/checklist-str3.jpg",
    ],
    iconComponent: PiFileTextThin,
  },
  {
    title: "Lista kontrolna - dom",
    image: "/housechecklist-str1.jpg",
    fullPages: [
      "/housechecklist-str1.jpg",
      "/housechecklist-str2.jpg",
      "/housechecklist-str3.jpg",
    ],
    iconComponent: PiFileTextThin,
  },
  {
    title: "Protokół 1/2",
    image: "/protokol-str1.jpg",
    fullPages: ["/protokol-str1.jpg"],
    iconComponent: PiFileTextThin,
  },
  {
    title: "Przykładowy protokół 2/2",
    image: "/protokol2-str1.jpg",
    fullPages: ["/protokol2-str1.jpg"],
    iconComponent: PiFileTextThin,
  },
];

const Docs = () => {
  const [selectedDoc, setSelectedDoc] = useState(null);

  const wrapper = "wrapper padding";
  const heading =
    "text-white font-raleway font-bold text-[22px] xs:text-[32px]";
  const subheading =
    "text-white font-montserrat text-[14px] xs:text-[18px] mb-[20px]";
  const separator = "w-[200px] h-[2px] bg-green mx-auto my-[30px]";
  const iconBg =
    "absolute h-[150px] xxs:h-[170px] xs:h-[250px] w-[150px] xxs:w-[170px] xs:w-[250px] left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%] opacity-[3%]";
  const iconSmall = "text-green w-[50px] h-[50px] z-10 mb-[10px] xs:mb-[20px]";
  const docCard =
    "relative w-[250px] xxs:w-[270px] xs:w-[320px] h-[200px] xs:h-[300px] m-[15px] p-[20px] xs:p-[50px] text-white text-[14px] sm:text-[16px] bg-navy hover:bg-navyHover shadow-xl shadow-navyHover flex flex-col justify-end items-center border-[2px] border-green";
  const btn =
    "bg-green hover:bg-greenHover text-white text-[12px] sm:text-[14px] px-6 sm:px-8 py-1 sm:py-1.5 my-[20px] z-10";

  const handleCloseModal = () => setSelectedDoc(null);

  return (
    <div>
      <div className="bg-navy text-center pt-[50px] xs:pt-[80px]">
        <div className={`${wrapper} py-[50px] xs:py-[80px]`}>
          <p className={subheading}>dokumenty</p>
          <h2 className={heading}>Najważniejsze informacje w jednym miejscu</h2>
          <p className={`${subheading} mt-[10px]`}>
            Sprawdź zasady naszej współpracy!
          </p>
          <div className={separator} />
        </div>
      </div>

      <div className="bg-navy pb-[100px] xs:pb-[200px]">
        <div
          className={`${wrapper} text-center text-white font-montserrat w-[90%] xl:w-[70%]`}
        >
          <p className="text-[14px] xs:text-[18px]">
            Przygotowaliśmy dla Ciebie komplet dokumentów, które dokładnie
            opisują zasady naszej współpracy – zapoznaj się z nimi na spokojnie.
          </p>
        </div>

        <div className={`${wrapper} pt-[50px] xs:pt-[80px]`}>
          <div className="flex flex-wrap justify-center">
            {documents.map((doc, index) => {
              const Icon = doc.iconComponent;
              return (
                <div key={index} className={docCard}>
                  <Icon className={iconBg} />
                  <Icon className={iconSmall} />
                  <div className="flex flex-col items-center ">
                    <h3 className="font-raleway text-[14px] xs:text-[20px] text-center">
                      {doc.title}
                    </h3>
                    <button className={btn} onClick={() => setSelectedDoc(doc)}>
                      Zobacz
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedDoc && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center p-4"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-[90vw] max-h-[90vh] overflow-y-auto px-[10px] xs:px-[20px] pt-[10px] pb-[30px] bg-whiteHover bg-opacity-85"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative z-10">
              <button
                className="sticky top-0 xs:left-[30px] text-greenHover text-[30px] xs:text-[45px] font-bold hover:text-black"
                onClick={handleCloseModal}
              >
                ×
              </button>

              <div className="flex flex-col gap-6 items-center mt-[30px]">
                {selectedDoc.fullPages.map((page, idx) => (
                  <img
                    key={idx}
                    src={page}
                    alt={`Strona ${idx + 1} - ${selectedDoc.title}`}
                    className="max-h-[120vh] object-contain"
                  />
                ))}
              </div>

              <button
                className="mt-6 px-8 py-2 bg-green text-white hover:bg-greenHover block mx-auto"
                onClick={handleCloseModal}
              >
                Zamknij
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Docs;
