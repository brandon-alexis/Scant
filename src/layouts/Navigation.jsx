import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X } from "lucide-react";

const links = [
    {
        title: "Inicio",
        to: "/"
    },
    {
        title: "Vehículos",
        to: "/vehiculos"
    },
    {
        title: "Accesorios",
        to: "/accesorios"
    }
];

export function Navigation() {
    const [desplazado, setDesplazado] = useState(false);
    const [menuAbierto, setMenuAbierto] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        // Al cambiar de página volvemos al inicio del documento.
        window.scrollTo(0, 0);
    }, [pathname]);

    useEffect(() => {
        const alDesplazar = () => setDesplazado(window.scrollY > 10);

        alDesplazar();
        window.addEventListener("scroll", alDesplazar, { passive: true });

        return () => window.removeEventListener("scroll", alDesplazar);
    }, []);

    return (
        <header className={`navigation${desplazado ? " navigation--scrolled" : ""}`}>
            <div className="navigation__inner">
                <Link to="/" className="logo" aria-label="Scant, ir al inicio">
                    <img src="/images/logo.png" alt="Scant" />
                </Link>

                <button
                    type="button"
                    className="nav-toggle"
                    aria-expanded={menuAbierto}
                    aria-controls="menu-principal"
                    aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
                    onClick={() => setMenuAbierto((abierto) => !abierto)}
                >
                    {menuAbierto ? <X size={22} /> : <Menu size={22} />}
                </button>

                <nav
                    id="menu-principal"
                    className={`nav${menuAbierto ? " nav--abierto" : ""}`}
                    aria-label="Navegación principal"
                >
                    <ul className="nav__list">
                        {links.map(({ title, to }) => (
                            <li key={to}>
                                <NavLink
                                    to={to}
                                    end={to === "/"}
                                    onClick={() => setMenuAbierto(false)}
                                    className={({ isActive }) =>
                                        `nav__link${isActive ? " nav__link--active" : ""}`
                                    }
                                >
                                    {title}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}
