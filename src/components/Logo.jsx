import { Link } from "react-router-dom";
import site from "../data/site.json";

// To use your own logo: put the file in public/images and set "logo" in site.json.
export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Anjivan home">
      {site.logo ? <img src={site.logo} alt="Anjivan" /> : <>Anji<span>van</span></>}
    </Link>
  );
}
