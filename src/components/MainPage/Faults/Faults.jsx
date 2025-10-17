import Usterki from "./Usterki";

const Faults = () => {
  const styles = {
    wrapper: "padding py-[100px] xs:py-[200px] bg-navy",
    title:
      "text-white text-center font-raleway text-[20px] xs:text-[30px] font-semibold mb-[5px]",
    subtitle: "text-white text-center font-raleway text-[14px] xs:text-[18px]",
    underline: "w-[200px] h-[2px] bg-green",
    underlineWrapper: "flex justify-center mt-[30px] mb-[50px] xs:mb-[100px]",
  };

  return (
    <div id="usterki">
      <div className={styles.wrapper}>
        <div>
          <p className={styles.title}>Przykładowe usterki</p>
          <p className={styles.subtitle}>
            Zgłoszenie usterki do protokołu odbioru technicznego zobowiązuje
            dewelopera do jej usunięcia!
          </p>
        </div>

        <div className={styles.underlineWrapper}>
          <div className={styles.underline}></div>
        </div>

        <Usterki />
      </div>
    </div>
  );
};

export default Faults;
