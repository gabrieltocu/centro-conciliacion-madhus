import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Check,
  ChevronDown,
  Clock3,
  FileCheck2,
  Gavel,
  Handshake,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import "./styles.css";

const services = [
  {
    icon: Handshake,
    number: "01",
    title: "Conciliación",
    text: "Construimos acuerdos justos, ágiles y eficaces con la orientación de un conciliador neutral.",
  },
  {
    icon: MessageCircle,
    number: "02",
    title: "Mediación",
    text: "Facilitamos el diálogo para que las partes encuentren soluciones sostenibles a sus diferencias.",
  },
  {
    icon: Gavel,
    number: "03",
    title: "Arbitraje",
    text: "Ofrecemos una vía especializada para resolver controversias con rigor técnico y seguridad jurídica.",
  },
  {
    icon: HeartHandshake,
    number: "04",
    title: "Amigable composición",
    text: "Un tercero experto define una solución vinculante, práctica y adecuada al conflicto presentado.",
  },
];

const goals = [
  {
    icon: Users,
    title: "Apoyo a operadores",
    text: "Respaldar con calidad y excelencia la labor de conciliadores, árbitros y amigables componedores.",
  },
  {
    icon: Sparkles,
    title: "Innovación en MASC",
    text: "Desarrollar herramientas que permitan una gestión cada vez más eficiente de los conflictos.",
  },
  {
    icon: Building2,
    title: "Acceso a la justicia",
    text: "Apoyar la ejecución de políticas públicas orientadas a acercar la justicia a la ciudadanía.",
  },
  {
    icon: BookOpen,
    title: "Estudio y conocimiento",
    text: "Analizar los contextos de aplicación de los MASC para fortalecer su efectividad.",
  },
  {
    icon: ShieldCheck,
    title: "Confianza y transparencia",
    text: "Consolidar la confianza de usuarios y comunidad mediante una gestión abierta y responsable.",
  },
  {
    icon: MessageCircle,
    title: "Cultura del diálogo",
    text: "Fomentar el consenso en la diferencia y contribuir a una convivencia pacífica.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Alianzas que transforman",
    text: "Trabajar con centros e instituciones que compartan objetivos de impacto social en Colombia.",
  },
];

const faqs = [
  {
    question: "¿Qué es la conciliación?",
    answer:
      "Es un método alternativo de solución de conflictos en el que dos o más personas buscan un acuerdo con la orientación de un conciliador imparcial.",
  },
  {
    question: "¿Qué asuntos pueden conciliarse?",
    answer:
      "Pueden tratarse, entre otros, conflictos familiares, civiles, comerciales, vecinales y relacionados con obligaciones, siempre que la ley permita llegar a un acuerdo.",
  },
  {
    question: "¿El acuerdo tiene validez legal?",
    answer:
      "Sí. Cuando se cumplen los requisitos legales, el acta de conciliación presta mérito ejecutivo y hace tránsito a cosa juzgada.",
  },
  {
    question: "¿Qué debo llevar a la primera orientación?",
    answer:
      "Tu documento de identidad, los datos de contacto de la otra parte y los documentos que permitan comprender el conflicto. Nuestro equipo te indicará si necesitas información adicional.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("hashchange", closeMenu);
    return () => window.removeEventListener("hashchange", closeMenu);
  }, []);

  return (
    <div className="site-shell">
      <div className="topbar">
        <div className="container topbar-inner">
          <p>Transformamos los conflictos en oportunidades de acuerdo.</p>
          <div className="topbar-links">
            <a href="tel:+570000000000">
              <Phone size={14} /> Atención al usuario
            </a>
            <a href="mailto:contacto@fundacionmadhus.org">
              <Mail size={14} /> contacto@fundacionmadhus.org
            </a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#inicio" aria-label="Inicio Madhus">
            <span className="brand-mark"><Scale size={28} /></span>
            <span>
              <strong>MADHUS</strong>
              <small>Centro de Conciliación</small>
            </span>
          </a>
          <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Navegación principal">
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#proceso">¿Cómo funciona?</a>
            <a href="#preguntas">Preguntas frecuentes</a>
            <a className="button button-small" href="#contacto">
              Solicitar orientación
            </a>
          </nav>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-overlay" />
          <div className="container hero-content">
            <div className="hero-copy">
              <span className="eyebrow light"><span /> Fundación Social Madhus</span>
              <h1>El diálogo abre el camino hacia una <em>solución justa.</em></h1>
              <p>
                Te acompañamos a resolver tus diferencias de forma ágil,
                confidencial y pacífica, con orientación jurídica y trato humano.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#contacto">
                  Inicia tu solicitud <ArrowRight size={18} />
                </a>
                <a className="text-link light-link" href="#servicios">
                  Conoce nuestros servicios
                </a>
              </div>
              <div className="hero-trust">
                <div><ShieldCheck /><span><strong>Confidencialidad</strong> en cada etapa</span></div>
                <div><Clock3 /><span><strong>Atención ágil</strong> y cercana</span></div>
              </div>
            </div>
          </div>
          <a className="scroll-indicator" href="#servicios" aria-label="Ir a servicios">
            <span>Descubre más</span><ChevronDown />
          </a>
        </section>

        <section className="intro section" id="servicios">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="eyebrow"><span /> Nuestros servicios</span>
                <h2>Alternativas para encontrar acuerdos que perduran.</h2>
              </div>
              <p>
                Ponemos a tu disposición mecanismos confiables de solución de
                conflictos, con operadores idóneos, neutralidad y seguridad jurídica.
              </p>
            </div>
            <div className="services-grid">
              {services.map(({ icon: Icon, number, title, text }) => (
                <article className="service-card" key={title}>
                  <div className="card-top">
                    <span className="service-icon"><Icon /></span>
                    <span className="service-number">{number}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a href="#contacto">Quiero orientación <ArrowRight size={16} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about section" id="nosotros">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-photo" role="img" aria-label="Personas dialogando en un proceso de conciliación" />
              <div className="experience-card">
                <Scale />
                <span><strong>Soluciones</strong> con sentido humano</span>
              </div>
            </div>
            <div className="about-content">
              <span className="eyebrow"><span /> Quiénes somos</span>
              <h2>Una justicia más cercana, accesible y equitativa.</h2>
              <div className="purpose-block">
                <span className="purpose-number">01</span>
                <div>
                  <h3>Nuestra misión</h3>
                  <p>
                    Ofrecer soluciones jurídicas a la comunidad mediante la
                    conciliación, proporcionando opciones justas, ágiles y eficaces
                    para resolver controversias.
                  </p>
                </div>
              </div>
              <div className="purpose-block">
                <span className="purpose-number">02</span>
                <div>
                  <h3>Nuestra visión</h3>
                  <p>
                    Prestar servicios con excelencia técnica, tecnología e
                    infraestructura adecuada, garantizando seguridad jurídica y
                    neutralidad para transformar el acceso a la justicia.
                  </p>
                </div>
              </div>
              <a className="text-link" href="#metas">Conoce nuestro compromiso <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="process section" id="proceso">
          <div className="container">
            <div className="section-heading centered">
              <span className="eyebrow"><span /> Tu ruta hacia el acuerdo <span /></span>
              <h2>Un proceso claro, de principio a fin.</h2>
              <p>Estamos contigo en cada paso para que tomes decisiones informadas.</p>
            </div>
            <div className="steps">
              {[
                ["01", FileCheck2, "Presenta tu solicitud", "Cuéntanos tu situación y comparte la información básica del conflicto."],
                ["02", Users, "Revisamos tu caso", "Nuestro equipo verifica la solicitud y orienta el mecanismo más adecuado."],
                ["03", MessageCircle, "Dialogamos", "Las partes participan en un espacio neutral guiado por un operador experto."],
                ["04", Check, "Construimos el acuerdo", "Las decisiones quedan consignadas con claridad y respaldo jurídico."],
              ].map(([number, Icon, title, text], index) => (
                <article className="step" key={title}>
                  <div className="step-icon"><Icon /></div>
                  {index < 3 && <span className="step-line" />}
                  <span className="step-number">{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="goals section" id="metas">
          <div className="container">
            <div className="section-heading split-heading goals-heading">
              <div>
                <span className="eyebrow light"><span /> Nuestra hoja de ruta</span>
                <h2>Metas que convierten nuestro propósito en acción.</h2>
              </div>
              <p>
                Trabajamos para fortalecer los MASC, la confianza ciudadana y una
                cultura de convivencia en Colombia.
              </p>
            </div>
            <div className="goals-grid">
              {goals.map(({ icon: Icon, title, text }, index) => (
                <article className="goal" key={title}>
                  <div className="goal-index">0{index + 1}</div>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="why section">
          <div className="container why-grid">
            <div className="why-copy">
              <span className="eyebrow"><span /> ¿Por qué conciliar?</span>
              <h2>Resolver un conflicto también puede ser construir futuro.</h2>
              <p>
                La conciliación pone a las personas en el centro. Permite crear
                soluciones propias y cuidar relaciones que pueden seguir siendo importantes.
              </p>
              <ul>
                <li><Check /> Ahorras tiempo y costos frente a un proceso judicial.</li>
                <li><Check /> Participas directamente en la construcción del acuerdo.</li>
                <li><Check /> Recibes acompañamiento de un tercero neutral.</li>
                <li><Check /> Proteges la privacidad de las partes.</li>
              </ul>
              <a className="button button-dark" href="#contacto">Habla con nuestro equipo <ArrowRight size={18} /></a>
            </div>
            <div className="quote-card">
              <span className="quote-mark">“</span>
              <blockquote>
                Fomentamos la cultura del diálogo y del consenso en la diferencia,
                como parte de la construcción de una cultura de convivencia.
              </blockquote>
              <div className="quote-source">
                <span className="brand-mark small"><Scale size={21} /></span>
                <div><strong>Fundación Social Madhus</strong><small>Compromiso institucional</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="faq section" id="preguntas">
          <div className="container faq-grid">
            <div className="faq-intro">
              <span className="eyebrow"><span /> Resolvemos tus dudas</span>
              <h2>Antes de comenzar, queremos que tengas claridad.</h2>
              <p>
                Estas son algunas de las preguntas más comunes sobre el proceso de
                conciliación.
              </p>
              <a className="text-link" href="#contacto">Tengo otra pregunta <ArrowRight size={17} /></a>
            </div>
            <div className="accordion">
              {faqs.map((faq, index) => {
                const active = openFaq === index;
                return (
                  <article className={active ? "faq-item active" : "faq-item"} key={faq.question}>
                    <button onClick={() => setOpenFaq(active ? -1 : index)} aria-expanded={active}>
                      <span>{faq.question}</span><ChevronDown />
                    </button>
                    <div className="faq-answer"><p>{faq.answer}</p></div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="contact section" id="contacto">
          <div className="container contact-card">
            <div className="contact-copy">
              <span className="eyebrow light"><span /> Estamos para escucharte</span>
              <h2>Da el primer paso hacia una solución.</h2>
              <p>
                Solicita una orientación inicial. Nuestro equipo revisará tu caso y
                te indicará cómo continuar.
              </p>
              <div className="contact-data">
                <a href="tel:+570000000000"><Phone /><span><small>Línea de atención</small>(+57) 000 000 0000</span></a>
                <a href="mailto:contacto@fundacionmadhus.org"><Mail /><span><small>Correo electrónico</small>contacto@fundacionmadhus.org</span></a>
                <div><MapPin /><span><small>Atención presencial</small>Colombia</span></div>
              </div>
            </div>
            <form
              className="contact-form"
              onSubmit={(event) => {
                event.preventDefault();
                setFormSent(true);
                event.currentTarget.reset();
              }}
            >
              <h3>Solicita orientación</h3>
              <p>Completa tus datos y nos pondremos en contacto.</p>
              <label>
                Nombre completo
                <input type="text" placeholder="Escribe tu nombre" required />
              </label>
              <div className="form-row">
                <label>
                  Correo electrónico
                  <input type="email" placeholder="tu@correo.com" required />
                </label>
                <label>
                  Teléfono
                  <input type="tel" placeholder="+57 000 000 0000" required />
                </label>
              </div>
              <label>
                ¿Cómo podemos orientarte?
                <textarea rows="4" placeholder="Cuéntanos brevemente tu situación" required />
              </label>
              <button className="button button-gold" type="submit">
                Enviar solicitud <ArrowRight size={18} />
              </button>
              {formSent && (
                <p className="form-success" role="status">
                  <Check size={17} /> Recibimos tu solicitud. Pronto nos pondremos en contacto.
                </p>
              )}
              <small className="privacy">Al enviar aceptas el tratamiento de tus datos personales.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand brand-light" href="#inicio">
              <span className="brand-mark"><Scale size={28} /></span>
              <span><strong>MADHUS</strong><small>Centro de Conciliación</small></span>
            </a>
            <p>Soluciones jurídicas humanas para una sociedad que dialoga.</p>
          </div>
          <div>
            <h3>Centro</h3>
            <a href="#nosotros">Quiénes somos</a>
            <a href="#metas">Misión y visión</a>
            <a href="#proceso">Cómo funciona</a>
          </div>
          <div>
            <h3>Servicios</h3>
            <a href="#servicios">Conciliación</a>
            <a href="#servicios">Mediación</a>
            <a href="#servicios">Arbitraje</a>
            <a href="#servicios">Amigable composición</a>
          </div>
          <div>
            <h3>Información</h3>
            <a href="#preguntas">Preguntas frecuentes</a>
            <a href="#contacto">Contáctanos</a>
            <a href="#contacto">Política de privacidad</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 Fundación Social Madhus. Todos los derechos reservados.</p>
          <p>Conciliamos para avanzar.</p>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
