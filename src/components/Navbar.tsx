import {NavLink} from "react-router-dom";

function Navbar(){
    return (
        <nav className="navbar">
            <strong className="navbar-brand">My Portfolio</strong>
            <div className="navbar-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/About">About</NavLink>
                <NavLink to="/Projects">Projects</NavLink>
                <NavLink to="/Contact">Contact</NavLink>
                <NavLink to="/Guestbook">Guestbook</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;