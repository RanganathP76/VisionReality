import { Link } from "react-router-dom";
import ProjectCards from "../components/ProjectCards";

export default function Projects() {
  return (
    <section className="py-20 px-6 bg-white text-center">
      <span className="text-sm tracking-widest uppercase text-[#b8860b] font-medium">Client Projects</span>
      <h1 className="text-4xl md:text-5xl font-extrabold mt-3 mb-4 text-gray-900">Delivered Projects and Case Studies</h1>
      <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-12">Websites and web apps we were hired to build. These belong to our clients; Vision Reality provided the development service.</p>
      <ProjectCards />
      <div className="mt-16">
        <Link to="/contact" className="inline-block px-8 py-4 bg-[#b8860b] text-white font-bold rounded-full shadow">Start Your Project</Link>
      </div>
    </section>
  );
}
