function Navbar() {
    return (
        <nav className="navbar navbar-dark bg-primary shadow">
            <div className="container-fluid d-flex align-items-center gap-4">
                <div className="navbar-logo">
                    <div className="logo-placeholder">Logo</div>
                </div>

                <ul className="navbar-nav flex-row gap-4 align-items-center m-0">
                    <li className="nav-item">
                        <a className="nav-link active" href="#">
                            <h5 className="m-0">
                                Inicio
                            </h5>
                        </a>
                    </li>

                    <li className="nav-item">
                        <a className="nav-link active" href="#">
                            <h5 className="m-0">
                               Servicios 
                            </h5>
                        </a>
                    </li>

                    <li className="nav-item">
                        <a className="nav-link active" href="#">
                            <h5 className="m-0">
                                Sobre Nosotros
                            </h5>
                        </a>
                    </li>

                    <li className="nav-item">
                        <a className="nav-link active" href="#">
                            <h5 className="m-0">
                                Equipo
                            </h5>
                        </a>
                    </li>

                    <li className="nav-item">
                        <a className="nav-link active" href="#">
                            <h5 className="m-0">
                                Testimonios
                            </h5>
                        </a>
                    </li>

                    <li className="nav-item">
                        <a className="nav-link active" href="#">
                            <h5 className="m-0">
                                Blog
                            </h5>
                        </a>
                    </li>

                    <li className="nav-item">
                        <a className="nav-link active" href="#">
                            <h5 className="m-0">
                                Contacto
                            </h5>
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    )
}
export default Navbar;