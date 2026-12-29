import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import ErpHub from "./pages/ErpHub";
import ErpPage from "./pages/ErpPage";
import NotFound from "./pages/NotFound";
import { ERPS } from "./data/erps";
import { PAGES } from "./data/seo";

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = PAGES[pathname.replace(/(.)\/$/, "$1")];
    document.title = page ? page.title : "Page not found | Vision Reality";
    if (page) document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/erp" element={<ErpHub />} />
          {ERPS.map((erp) => (
            <Route key={erp.slug} path={`/${erp.slug}`} element={<ErpPage erp={erp} />} />
          ))}
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
