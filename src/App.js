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
import ProductSections from "./components/ProductSections";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import { ERPS } from "./data/erps";
import { PROJECTS } from "./data/projects";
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
    window.scrollTo(0, 0);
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
        <Route path="/products" element={<><h1 className="text-4xl font-extrabold text-center pt-16 pb-4 px-6">Vision Reality Products</h1><ProductSections/></>} />
        {ERPS.map((e) => <Route key={e.slug} path={`/${e.slug}`} element={<Detail eyebrow={e.name} item={e} interest={e.short} />} />)}
        {PROJECTS.map((p) => <Route key={p.slug} path={`/projects/${p.slug}`} element={<Detail eyebrow="Client Project · Case Study" item={p} project />} />)}
        {SERVICE_PAGES.map((s) => <Route key={s.slug} path={`/services/${s.slug}`} element={<Detail eyebrow="Our Services" item={s} interest={s.name} />} />)}
      </Routes>
      <Footer />
    </>
  );
}
