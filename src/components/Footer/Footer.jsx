import { FiPhone } from "react-icons/fi";
import { TfiEmail } from "react-icons/tfi";
import { CiFacebook, CiInstagram, CiLinkedin } from "react-icons/ci";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const icon = "mr-[5px] mt-[3px]";
  const text = "text-white text-[12px] xs:text-[14px] font-montserrat";
  const columns = "flex flex-col space-y-[5px] xs:space-y-[10px]";
  const media =
    "text-white hover:text-green h-[25px] xs:h-[30px] w-[25px] xs:w-[30px]";


  return (
    <div id="kontakt" className="bg-navy">
      <div className="wrapper px-[30px] xs:px-[60px] pt-[30px] xs:pt-[60px] space-y-[20px]">
        <div className="flex justify-between mb-[30px]">
          <Link
            className="font-normal font-raleway text-[25px] xs:text-[30px] sm:text-[40px] text-white"
            to="/"
          >
            J-KA <span className="text-green font-bold">BUD</span>
          </Link>
          <div className="flex items-center space-x-[10px]">
            <a
              href="https://www.facebook.com/profile.php?id=61577693998379"
              target="_blank"
              rel="noopener noreferrer"
              alt="facebook icon"
            >
              <CiFacebook className={`${media}`} />
            </a>
            <a
              href="https://www.instagram.com/jka_bud/"
              target="_blank"
              rel="noopener noreferrer"
              alt="instagram icon"
            >
              <CiInstagram className={`${media}`} />
            </a>
            <a
              href="https://www.linkedin.com/company/j-ka-bud/"
              target="_blank"
              rel="noopener noreferrer"
              alt="linkedin icon"
            >
              <CiLinkedin className={`${media}`} />
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row space-y-[30px] xs:space-y-[50px] sm:space-y-0 sm:space-x-[10%]">
          <div className={`${columns}`}>
            <div>
              <a
                className={`${text} flex hover:text-green`}
                href="tel:737161885"
              >
                <FiPhone className={`${icon}`} />
                737 161 885
              </a>
            </div>
            <div>
              <a
                className={`${text} flex hover:text-green`}
                href="mailto:biuro@j-kabud.com"
              >
                <TfiEmail className={`${icon}`} />
                biuro@j-kabud.com
              </a>
            </div>
            <p className={`${text}`}>NIP : </p>
            <p className={`${text}`}>REGON : </p>
          </div>
          <div className={`${columns}`}>
            <Link className={`${text} hover:text-green`} to="/">
              Home
            </Link>
            <a className={`${text} hover:text-green`} href="#odbiory">
              Odbiory
            </a>
            <a className={`${text} hover:text-green`} href="#oferta">
              Oferta
            </a>
            <a className={`${text} hover:text-green`} href="#kontakt">
              Kontakt
            </a>
          </div>
          <div className={`${columns}`}>
            <Link to="/ciasteczka" className={`${text} hover:text-green`}>
              Pliki cookies
            </Link>
            <Link
              to="/polityka-prywatnosci"
              className={`${text} hover:text-green`}
            >
              Polityka prywatności
            </Link>

            <Link to="/regulamin" className={`${text} hover:text-green`}>
              Regulamin
            </Link>
          </div>
          <div className={`${columns}`}>
            <Link to="/dokumenty" className={`${text} hover:text-green`}>
              Dokumenty
            </Link>
            <Link
              to="/najczęściej-zadawane-pytania"
              className={`${text} hover:text-green`}
            >
              FAQ
            </Link>
          </div>
        </div>

        <p className="text-white text-[10px] xs:text-[12px] font-montserrat flex justify-end pt-[100px] pb-[15px]">
          programmed by
          <a
            className="hover:text-green"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/takielunek?tab=repositories"
          >
            &nbsp;takielunek
          </a>
        </p>
      </div>
      <div className="w-full h-[1px] bg-green"></div>
      <div className="wrapper">
        <p className="text-white text-[10px] xs:text-[12px] font-montserrat flex justify-center py-[20px]">
          Copyright &copy; {currentYear}{" "}
          <span className="hidden xs:block">
            &nbsp;wszelkie prawa zastrzeżone&nbsp;
          </span>{" "}
          J-KA
          <span className="text-green font-bold">&nbsp;BUD</span>.
        </p>
      </div>
    </div>
  );
};

export default Footer;
