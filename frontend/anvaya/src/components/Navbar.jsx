function Navbar() {

    return (
        <>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 py-3">
            <div className="container-fluid">
                <a className="navbar-brand" href="/">
                    Anvaya CRM
                </a>
                <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarMenu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                    <div className="collapse navbar-collapse" id="navbarMenu">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <a className="nav-link" href="/">
                                Dashboard
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/leads">
                                Leads
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/agents">
                                Sales Agents
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/reports">
                                Reports
                                </a>
                            </li>
                        </ul>
                    </div>
            </div>
        </nav>
        </>
    )
}

export default Navbar;