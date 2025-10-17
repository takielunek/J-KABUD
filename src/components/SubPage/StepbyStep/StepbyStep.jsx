import First from "./First"
import Second from "./Second";
import Third from "./Third";
import GoodToKnow from "./GoodToKnow";

const StepbyStep = () => {
      const separator = "w-[200px] h-[3px] bg-green mx-auto my-[30px]";

  return (
    <div
      id="krok-po-kroku"
      className="bg-navy text-white font-raleway text-[12px] xs:text-[16px] py-[100px] xs:py-[200px]"
    >
      <div className="wrapper padding">
        <div className="pb-[50px] xs:pb-[100px] text-white text-center font-raleway">
          <p className="text-[20px] xs:text-[30px] font-semibold mb-[5px]">
            Krok po kroku
          </p>
          <p className="text-[14px] xs:text-[18px]">
            Jak wygląda odbiór techniczny? Sprawdź nas w praktyce!
          </p>
          <div className={separator} />
        </div>
        <div className="grid grid-cols-1 xxl:grid-cols-3 gap-[100px] xxl:gap-[50px]">
          <First />
          <Second />
          <Third />
        </div>
        <GoodToKnow />
      </div>
    </div>
  );
};

export default StepbyStep;
