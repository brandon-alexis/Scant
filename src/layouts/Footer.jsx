import { Link } from "react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

const enlaces = [
    { title: "Inicio", to: "/" },
    { title: "Vehículos", to: "/vehiculos" },
    { title: "Accesorios", to: "/accesorios" },
];

const datosContacto = [
    {
        icono: MapPin,
        texto: "Calle 123 #45-67, Bogotá, Colombia",
    },
    {
        icono: Phone,
        texto: "+57 300 123 4567",
        href: "tel:+573001234567",
    },
    {
        icono: Mail,
        texto: "contacto@scant.com",
        href: "mailto:contacto@scant.com",
    },
    {
        icono: Clock,
        texto: "Lun a sáb, 8:00 a. m. - 6:00 p. m.",
    },
];

const redesSociales = [
    { nombre: "Instagram", url: "https://www.instagram.com" },
    { nombre: "Facebook", url: "https://www.facebook.com" },
    { nombre: "YouTube", url: "https://www.youtube.com" },
];

const anioActual = new Date().getFullYear();

export function Footer() {
    return (
        <footer className="footer">
            <div className="footer__inner">
                <div className="footer__brand">
                    <Link to="/" className="footer__logo" aria-label="Scant, ir al inicio">
                        <img src="/images/logo.png" alt="Scant" />
                    </Link>
                    <p className="footer__description">
                        Vehículos y accesorios seleccionados para que encuentres todo lo
                        que necesitas en un solo lugar.
                    </p>
                    <div className="footer__social">
                        {redesSociales.map(({ nombre, url }) => (
                            <a
                                key={nombre}
                                className="footer__social-link"
                                href={url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                {nombre}
                            </a>
                        ))}
                    </div>
                </div>

                <nav className="footer__column" aria-label="Enlaces del pie de página">
                    <h3 className="footer__title">Navegación</h3>
                    <ul className="footer__links">
                        {enlaces.map(({ title, to }) => (
                            <li key={to}>
                                <Link to={to}>{title}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="footer__column footer__column--contacto">
                    <h3 className="footer__title">Contacto</h3>
                    <ul className="footer__contact">
                        {datosContacto.map(({ icono: Icono, texto, href }) => (
                            <li key={texto}>
                                <Icono size={16} aria-hidden="true" />
                                {href ? <a href={href}>{texto}</a> : <span>{texto}</span>}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="footer__bottom">
                <div className="footer__bottom-inner">
                    <p>© {anioActual} Scant. Todos los derechos reservados.</p>
                    <p>Sitio de demostración con datos ficticios.</p>
                </div>
            </div>
        </footer>
    );
}
