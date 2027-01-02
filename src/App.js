import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Services from "./pages/Services";
import Detail from "./pages/Detail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { SERVICE_PAGES } from "./data/services";
import { PAGES } from "./data/seo";

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const page = PAGES[pathname.replace(/(.)\/$/, "$1")];
    if (page) {
      document.title = page.title;
      document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    }
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <>
      <Header />
      <main className="page" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/services" element={<Services />} />
          {SERVICE_PAGES.map((s) => <Route key={s.slug} path={`/services/${s.slug}`} element={<Detail item={s} />} />)}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
