import { NavLink } from "react-router-dom";

function Navbar() {

    return (
        <>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 py-3">
            <div className="container-fluid">
                <NavLink className="navbar-brand" to="/">
                    Anvaya CRM
                </NavLink>
                <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarMenu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                    <div className="collapse navbar-collapse" id="navbarMenu">
                        <ul className="navbar-nav ms-auto gap-3">
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/">
                                    Dashboard
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/leads">
                                    Leads
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/agents">
                                    Sales Agents
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/reports">
                                    Reports
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/lead-status">
                                    Lead Status
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/sales-agent-view">
                                    Sales Agent View
                                </NavLink>
                            </li>
                        </ul>
                    </div>
            </div>
        </nav>
        </>
    )
}

export default Navbar;