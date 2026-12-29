import { Link } from "react-router-dom";
import { Hero } from "../components/Blocks";

export default function NotFound() {
  return (
    <Hero eyebrow="404" title="Page not found" text="This page does not exist.">
      <Link to="/" className="btn btn-gold">Go home</Link>
    </Hero>
  );
}
