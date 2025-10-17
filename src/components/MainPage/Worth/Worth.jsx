const Worth = () => {
  const text = "text-black text-center font-raleway";

  return (
    <div
      id="odbiór-techniczny"
      className="wrapper padding pt-[100px] xs:pt-[200px] pb-[50px] xs:pb-[100px]"
    >
      <p className={`${text} text-[14px] xs:text-[18px]`}>
        Sprawdzamy to, czego nie widzisz!
      </p>
      <p className={`${text} text-[20px] xs:text-[30px] font-bold`}>
        Dlaczego warto skorzystać z profesjonalnego odbioru technicznego?
      </p>

      <div className="flex justify-center mt-[30px] mb-[50px] sm:mb-[100px]">
        <div className="w-[200px] h-[3px] bg-green"></div>
      </div>

      <div className="flex flex-col-reverse sm:flex-row justify-center text-center">
          <p className="whitespace-nowrap flex flex-row font-normal justify-center sm:justify-start font-raleway text-[25px] xs:text-[40px] text-navy mt-[50px] sm:mt-0">
            J-KA&nbsp; <span className="text-green font-bold">BUD</span>
          </p>
        <div className="w-[3px] h-[70px] bg-navy mx-[30px] hidden sm:block"></div>
        <p className="w-full text-[12px] xs:text-[16px] text-black font-raleway text-center sm:text-justify">
          <span className="font-bold">Profesjonalny odbiór techniczny</span> to
          kluczowy etap zakupu nieruchomości, który pozwala na rzetelną
          weryfikację jakości wykonania lokalu przed jego formalnym przejęciem.
          Doświadczony inżynier, posługując się normami budowlanymi i wiedzą
          techniczną, precyzyjnie identyfikuje ewentualne wady i niezgodności z
          umową deweloperską. Sporządzony protokół usterek stanowi podstawę do
          ich usunięcia na koszt dewelopera, co minimalizuje ryzyko dodatkowych
          wydatków w przyszłości. Skorzystanie z tej usługi to gwarancja
          bezpieczeństwa, oszczędności oraz pewność, że inwestycja spełnia
          wszystkie wymagane standardy.
        </p>
      </div>
    </div>
  );
};

export default Worth;
