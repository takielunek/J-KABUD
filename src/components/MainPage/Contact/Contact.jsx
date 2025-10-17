import { FiPhone } from "react-icons/fi";
import { TfiEmail } from "react-icons/tfi";
import Form from "./Form";

const Contact = () => {
  const styles = {
    wrapper: "wrapper",
    container: "padding py-[100px] xs:py-[200px]",
    title:
      "text-black text-center font-raleway text-[20px] xs:text-[30px] font-bold",
    subtitle: "text-black text-center font-raleway text-[14px] xs:text-[18px]",
    underline: "w-[200px] h-[3px] bg-green",
    layout:
      "flex flex-col lg:flex-row justify-between space-y-[50px] xs:space-y-[80px] sm:space-y-[100px] lg:space-y-0",
    brand: "font-normal font-raleway text-[30px] xs:text-[40px] text-navy",
    divider:
      "w-[70px] xl:w-[3px] h-[3px] block lg:hidden xxl:block xl:h-[70px] bg-navy my-[20px] xs:my-[30px] mx-auto xl:mx-[30px] xl:my-0",
    contactText:
      "text-[14px] xs:text-[16px] text-black font-montserrat hover:text-green",
    icon: "mr-[5px] mt-[3px]",
  };

  return (
    <div className={styles.wrapper} id="kontakt">
      <div className={styles.container}>
        <p className={styles.title}>Kontakt</p>
        <p className={styles.subtitle}>
          Skontaktuj się z inżynierem przed odbiorem!
        </p>

        <div className="flex justify-center mt-[30px] mb-[50px] xs:mb-[80px] sm:mb-[100px]">
          <div className={styles.underline}></div>
        </div>

        <div className={styles.layout}>
          <div className="flex flex-col xxl:flex-row justify-center lg:justify-start">
            <div className="lg:w-[190px]">
              <p className="flex flex-row justify-center lg:justify-start font-normal font-raleway text-[25px] xs:text-[40px] text-navy mt-[50px] sm:mt-0">
                J-KA&nbsp; <span className="text-green font-bold">BUD</span>
              </p>
            </div>

            <div className={styles.divider}></div>

            <div className="mt-[10px] space-y-[10px]">
              <a
                className={`${styles.contactText} flex justify-center lg:justify-start`}
                href="tel:737161885"
              >
                <FiPhone className={styles.icon} />
                737 161 885
              </a>
              <a
                className={`${styles.contactText} flex justify-center lg:justify-start`}
                href="mailto:biuro@j-kabud.com"
              >
                <TfiEmail className={styles.icon} />
                biuro@j-kabud.com
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <Form />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
