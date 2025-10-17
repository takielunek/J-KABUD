import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainPage from "./pages/MainPage";
import StepbyStepPage from "./pages/StepbyStepPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import RegulationsPage from "./pages/RegulationsPage";
import CookiesPolicyPage from "./pages/CookiesPolicyPage";
import DocsPage from "./pages/DocsPage";
import FAQPage from "./pages/FAQPage";
import CalcPage from "./pages/CalcPage";
import ScrollToTopButton from "./ScrollToTopButton";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import CookieInfo from "./components/CookieInfo/CookieInfo";

const AllRoutes = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/krok-po-kroku" element={<StepbyStepPage />} />
        <Route path="/polityka-prywatnosci" element={<PrivacyPolicyPage />} />
        <Route path="/regulamin" element={<RegulationsPage />} />
        <Route path="/ciasteczka" element={<CookiesPolicyPage />} />
        <Route path="/dokumenty" element={<DocsPage />} />
        <Route path="/najczęściej-zadawane-pytania" element={<FAQPage />} />
        <Route path="/kalkulator" element={<CalcPage />} />
      </Routes>
      <ScrollToTopButton />
      <CookieInfo />
    </BrowserRouter>
  );
};

export default AllRoutes;
