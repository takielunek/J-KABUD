import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function CookieInfo() {
  const [seen, setSeen] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Sprawdzamy, czy baner był już pokazany w tej sesji
    const hasSeenSession = sessionStorage.getItem("cookieInfoSeen");
    if (location.pathname === "/" && !hasSeenSession) {
      setSeen(false); // pokaż baner
    } else {
      setSeen(true); // ukryj na podstronach lub jeśli już pokazany
    }
  }, [location]);

  const handleClose = () => {
    sessionStorage.setItem("cookieInfoSeen", "true");
    setSeen(true);
  };

  if (seen) return null;

  return (
    <div className="fixed bottom-0 w-full bg-navy text-white py-[20px] shadow-lg z-50">
      <div className="wrapper px-[15px] xs:px-[30px] xl:px-[150px] xxl:px-[200px] xxxl:px-[300px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[10px] xs:text-[12px] font-raleway text-center sm:text-left">
          Ta strona korzysta wyłącznie z niezbędnych plików cookies
          zapewniających jej prawidłowe działanie. Szczegóły znajdziesz w{" "}
          <a href="/ciasteczka" className="text-green hover:text-greenHover">
            Polityce Cookies
          </a>
          .
        </p>
        <button
          onClick={handleClose}
          className="text-[10px] xs:text-[12px] py-[6px] px-[50px] bg-green text-white font-raleway hover:bg-greenHover"
        >
          OK
        </button>
      </div>
    </div>
  );
}
