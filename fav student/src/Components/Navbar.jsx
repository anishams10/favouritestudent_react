import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <div className="sidebar">

            <h2 className="sidebar-title">StudentHub</h2>

            <nav className="sidebar-links">

                <NavLink to="/" className="nav-link">
                    <span>👨‍🎓</span>
                    Student List
                </NavLink>

                <NavLink to="/favourites" className="nav-link">
                    <span>❤️</span>
                    Favourite Students
                </NavLink>

            </nav>

        </div>
    );
}

export default Navbar;