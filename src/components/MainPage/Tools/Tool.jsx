import Tools from "./Tools";

const Tool = () => {
  const text = "text-center font-raleway";

  return (
    <div className="padding bg-white text-black py-[100px] xs:py-[200px]">
      <div>
        <p className={`${text} text-[20px] xs:text-[30px] font-bold`}>
          Profesjonalna kontrola jakości
        </p>
        <p className={`${text} text-[14px] xs:text-[18px]`}>
          Dzięki miernikom i narzędziom budowlanym precyzyjnie oceniam jakość
          wykonania Twojej nieruchomości.
        </p>
      </div>
      <div className="flex justify-center mt-[30px] mb-[50px] xs:mb-[100px]">
        <div className="w-[200px] h-[3px] bg-green"></div>
      </div>
      <Tools />
    </div>
  );
};

export default Tool;
