import { useCallback, useState } from "react";
import { Link } from "react-router";
import {
    ArrowRight,
    ClockFading,
    MapPinPen,
    Star,
    TicketPercent,
} from "lucide-react";
import { AccessoryCard } from "../components/AccessoryCard";
import { AccessoryDetailModal } from "../components/AccessoryDetailModal";
import { BrandList } from "../components/BrandList";
import { ButtonLink } from "../components/ButtonLink";
import { VehicleCard } from "../components/VehicleCard";
import { VehicleDetailModal } from "../components/VehicleDetailModal";
import { accesorios } from "../data/accesorios";
import { marcas, vehiculos } from "../data/vehiculos";
import { Hero } from "../layouts/Hero";
import { Main } from "../layouts/Main";
import { Section } from "../layouts/Section";
import { SectionDivisor } from "../layouts/SectionDivisor";
import { SectionConfiguracionVehiculo } from "../layouts/SectionConfiguracionVehiculo";

const infoList = [
    {
        id: 1,
        title: "encuentranos en cualquier lugar",
        description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur minima vel veritatis a hic fugiat excepturi doloribus. Voluptatem quidem itaque, suscipit, non similique porro delectus odit nam ipsam, officia omnis.",
        icon: <MapPinPen />
    },
    {
        id: 2,
        title: "Precios Accesibles",
        description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur minima vel veritatis a hic fugiat excepturi doloribus. Voluptatem quidem itaque, suscipit, non similique porro delectus odit nam ipsam, officia omnis.",
        icon: <TicketPercent />
    },
    {
        id: 3,
        title: "Modelos de temporada",
        description: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur minima vel veritatis a hic fugiat excepturi doloribus. Voluptatem quidem itaque, suscipit, non similique porro delectus odit nam ipsam, officia omnis.",
        icon: <ClockFading />
    },
];

const idsVehiculosDestacados = [23, 37, 68];
const idsAccesoriosDestacados = [11, 29, 41];

const vehiculosDestacados = vehiculos.filter((vehiculo) =>
    idsVehiculosDestacados.includes(vehiculo.id)
);
const accesoriosDestacados = accesorios.filter((accesorio) =>
    idsAccesoriosDestacados.includes(accesorio.id)
);

const estadisticas = [
    { valor: vehiculos.length, etiqueta: "Vehículos disponibles" },
    { valor: accesorios.length, etiqueta: "Accesorios en catálogo" },
    { valor: marcas.length, etiqueta: "Marcas aliadas" },
    { valor: "10+", etiqueta: "Años acompañando conductores" },
];

const testimonios = [
    {
        nombre: "Mariana Cárdenas",
        rol: "Cliente Honda Civic",
        texto: "Encontré mi carro ideal en menos de una semana. El proceso fue claro, sin sorpresas y con un acompañamiento excelente.",
        foto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    },
    {
        nombre: "Julián Ospina",
        rol: "Cliente Chevrolet Equinox",
        texto: "Los accesorios llegaron justo a tiempo y la asesoría para elegir los compatibles fue impecable. Quedé muy satisfecho.",
        foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    },
    {
        nombre: "Valentina Ríos",
        rol: "Cliente Mazda MX-5",
        texto: "Me encantó poder comparar modelos, precios y accesorios en un solo lugar. Volvería a comprar sin dudarlo.",
        foto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    },
];

export function LandingPage() {
    const [vehiculoSeleccionado, setVehiculoSeleccionado] = useState(null);
    const [accesorioSeleccionado, setAccesorioSeleccionado] = useState(null);

    const cerrarVehiculo = useCallback(() => setVehiculoSeleccionado(null), []);
    const cerrarAccesorio = useCallback(() => setAccesorioSeleccionado(null), []);

    return (
        <Main>
            <Hero
                title="Tu proximo vehiculo comienza aqui"
                subtitle="Obten 20% de descuento en tu primer vehiculo"
                urlImage="/images/hero_background001.jpg"
            >
                <ButtonLink route="/vehiculos" variant="primary">
                    Conducir Ahora
                </ButtonLink>
            </Hero>

            <BrandList />

            <Section>
                <p className="section__subtitle section__subtitle--center">
                    unete a la revolucion
                </p>
                <h2 className="section__title section__title--center">
                    Carasteristicas explusivas para todos nuestros vehiculos a tu alcance
                </h2>
                <div className="info">
                    {infoList.map(({ id, title, description, icon }) => (
                        <div className="info__card" key={id}>
                            <div className="info__icon">
                                {icon}
                            </div>
                            <span className="info__title">{title}</span>
                            <p className="info__description">{description}</p>
                        </div>
                    ))}
                </div>
            </Section>

            <Section>
                <header className="featured__header">
                    <div>
                        <p className="section__subtitle">Selección Scant</p>
                        <h2 className="section__title">Vehículos destacados</h2>
                    </div>
                    <Link to="/vehiculos" className="featured__link">
                        Ver todos los vehículos
                        <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                </header>
                <div className="vehicle-grid">
                    {vehiculosDestacados.map((vehiculo) => (
                        <VehicleCard
                            key={vehiculo.id}
                            vehiculo={vehiculo}
                            onSelect={setVehiculoSeleccionado}
                        />
                    ))}
                </div>
            </Section>

            <section className="stats" aria-label="Scant en cifras">
                <div className="stats__inner">
                    {estadisticas.map(({ valor, etiqueta }) => (
                        <div className="stats__item" key={etiqueta}>
                            <p className="stats__value">{valor}</p>
                            <p className="stats__label">{etiqueta}</p>
                        </div>
                    ))}
                </div>
            </section>

            <SectionDivisor urlBackground="/images/divisor_background001.jpg" />

            <Section>
                <header className="featured__header">
                    <div>
                        <p className="section__subtitle">Complementa tu vehículo</p>
                        <h2 className="section__title">Accesorios destacados</h2>
                    </div>
                    <Link to="/accesorios" className="featured__link">
                        Ver todos los accesorios
                        <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                </header>
                <div className="accessory-grid">
                    {accesoriosDestacados.map((accesorio) => (
                        <AccessoryCard
                            key={accesorio.id}
                            accesorio={accesorio}
                            onSelect={setAccesorioSeleccionado}
                        />
                    ))}
                </div>
            </Section>

            <Section>
                <p className="section__subtitle section__subtitle--center">
                    Historias que nos motivan
                </p>
                <h2 className="section__title section__title--center">
                    Lo que dicen nuestros clientes
                </h2>
                <div className="testimonials">
                    {testimonios.map(({ nombre, rol, texto, foto }) => (
                        <article className="testimonial" key={nombre}>
                            <div
                                className="testimonial__stars"
                                role="img"
                                aria-label="Calificación: 5 de 5 estrellas"
                            >
                                {Array.from({ length: 5 }, (_, indice) => (
                                    <Star
                                        key={indice}
                                        size={16}
                                        fill="currentColor"
                                        aria-hidden="true"
                                    />
                                ))}
                            </div>
                            <p className="testimonial__text">“{texto}”</p>
                            <div className="testimonial__author">
                                <img
                                    className="testimonial__avatar"
                                    src={foto}
                                    alt=""
                                    loading="lazy"
                                />
                                <div>
                                    <p className="testimonial__name">{nombre}</p>
                                    <p className="testimonial__role">{rol}</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </Section>

            <SectionConfiguracionVehiculo />

            {vehiculoSeleccionado && (
                <VehicleDetailModal
                    vehiculo={vehiculoSeleccionado}
                    onClose={cerrarVehiculo}
                />
            )}

            {accesorioSeleccionado && (
                <AccessoryDetailModal
                    accesorio={accesorioSeleccionado}
                    onClose={cerrarAccesorio}
                />
            )}
        </Main>
    );
}
