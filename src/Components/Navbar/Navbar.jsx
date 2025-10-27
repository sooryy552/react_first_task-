import {NavLink } from "react-router-dom";
import'./Navbar.css'
export default function Navbar() {
  return (
    <>
    
    <nav className="navbar navbar-expand-lg  position-fixed top-0 start-0 end-0 z-3 p-4 ">
  <div className="container">
    <NavLink className="navbar-brand text-white fs-2 fw-bold " to={''}>START FRAMEWORK</NavLink>
    <button className="navbar-toggler " type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon " />
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto me-4">
        <li className="nav-item">
          <NavLink className="nav-link active text-white fw-bold  ms-3" aria-current="page" to="About">ABOUT</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white fw-bold ms-3" to="Portfolio">PORTFOLIO</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white fw-bold ms-3" to="Contact">CONTACT</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav>

    </>
  )
}
