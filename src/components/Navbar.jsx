import { Link, NavLink } from "react-router-dom";
import { usePlan } from "../context/PlanContext";

export default function Navbar() {
  const { ids } = usePlan();
  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        <span aria-hidden="true">💪</span> FitTrack
      </Link>
      <nav aria-label="Principal" className="navbar__links">
        <NavLink to="/" end>Entrenamientos</NavLink>
        <NavLink to="/mi-plan">Mi plan ({ids.length})</NavLink>
      </nav>
    </header>
  );
}
