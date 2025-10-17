
const Header = () => {
  const styles = {
    wrapper:
      "relative w-full h-[90vh] bg-[url('/bg.jpg')] bg-cover bg-center bg-no-repeat mt-[50px] sm:mt-[100px] ",
    text: "text-white text-center font-raleway",
    buttons:
      "shadow-xl shadow-navyHover text-[14px] xs:text-[16px] font-raleway py-[6px] xs:py-[10px] w-[160px] xs:w-[180px] text-center inline-block",
    icon: "absolute text-white h-[140px] w-[140px] opacity-[3%]",
  };

  return (
    <div className={styles.wrapper}>
      <div className="absolute inset-0 bg-[#273a3f]/90 backdrop-grayscale"></div>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-[30px] xs:px-[60px]">
        <h1
          className={`${styles.text} text-[30px] sm:text-[40px] ss:text-[45px]`}
        >
          ODBIORY TECHNICZNE NIERUCHOMOŚCI DEWELOPERSKICH
        </h1>
        <p className={`${styles.text} text-[15px] ss:text-[20px] mt-[15px]`}>
          Kielce | Skarżysko-Kamienna | Radom | Końskie | Starachowice
        </p>
        <div className="flex flex-col xs:flex-row space-y-4 xs:space-x-6 xs:space-y-0 mt-[30px] xs:mt-[70px]">
          <a
            className={`${styles.buttons} text-white bg-green hover:bg-greenHover`}
            href="#odbiory"
          >
            krok po kroku
          </a>
          <a
            className={`${styles.buttons} bg-white hover:bg-whiteHover`}
            href="#oferta"
          >
            oferta
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
