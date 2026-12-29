import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Projects from "./pages/Projects";
import Detail from "./pages/Detail";
import ErpPage from "./pages/ErpPage";
import { PageHero, Cta } from "./components/ui";
import ProductSections from "./components/ProductSections";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import { ERPS } from "./data/erps";
import { SERVICE_PAGES } from "./data/services";
import { PAGES } from "./data/seo";

export default function App(){
  const { pathname } = useLocation();

  useEffect(() => {
    const page = PAGES[pathname.replace(/(.)\/$/, "$1")];
    if (page) {
      document.title = page.title;
      document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    }
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <FloatingWhatsApp />
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/services" element={<Services/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/projects" element={<Projects/>} />
        <Route path="/products" element={<><PageHero eyebrow="Products" title="Vision Reality ERP software" text="Cloud ERP products for schools, colleges, hospitals, gyms and salons in Bangalore and Karnataka."/><ProductSections/><Cta title="Which ERP do you need?"/></>} />
        {ERPS.map((e) => <Route key={e.slug} path={`/${e.slug}`} element={<ErpPage erp={e} />} />)}
        {SERVICE_PAGES.map((s) => <Route key={s.slug} path={`/services/${s.slug}`} element={<Detail item={s} />} />)}
      </Routes>
      <Footer />
    </>
  );
}
