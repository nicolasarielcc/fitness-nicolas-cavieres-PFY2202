import { Link, NavLink } from "react-router-dom";
import IconoCategoria from "./IconoCategoria";
import { usePlan } from "../context/PlanContext";

export default function Navbar() {
  const { ids } = usePlan();
  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        <IconoCategoria categoria="HIIT" tamano={22} /> FitTrack
      </Link>
      <nav aria-label="Principal" className="navbar__links">
        <NavLink to="/" end>Entrenamientos</NavLink>
        <NavLink to="/mi-plan">Mi plan ({ids.length})</NavLink>
      </nav>
    </header>
  );
}
