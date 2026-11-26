import CountUp from "./CountUp";
import ArchPhoto from "./ArchPhoto";
import Reveal from "./Reveal";
import Statement from "./Statement";
import { PORTFOLIO, ALL_SKILLS } from "@/data/portfolio";

const STATEMENT =
  "Construyo software con calma, criterio y cariño por el detalle. Me gusta entender el problema, ordenar las ideas y entregar algo que funcione, se vea bien y se pueda mantener.";

export default function About() {
  return (
    <section className="ab" id="sobre-mi">
      <Reveal className="ab__visual">
        <div className="ab__frame" aria-hidden="true" />
        <svg className="ab__orbit" viewBox="0 0 400 300" fill="none" aria-hidden="true"><ellipse cx="200" cy="150" rx="192" ry="92" transform="rotate(-20 200 150)" /></svg>
        <ArchPhoto srcs={["assets/foto-sobre-mi.jpg"]} alt="Eimy Juliana Ruiz Torres" hint="assets/foto-sobre-mi.jpg" />
        <span className="ab__num" aria-hidden="true">01</span>
        <i className="sph ab__sph" aria-hidden="true" />
      </Reveal>

      <div className="ab__text">
        <Reveal as="h2" className="st">Sobre mí</Reveal>
        <Statement text={STATEMENT} />
        <Reveal as="p">
          Soy desarrolladora de software y tecnóloga en Análisis y Desarrollo de Software. Donde más disfruto
          trabajar es en el frontend: pensar la estructura de cada página y cuidar su diseño, porque la parte
          visual es lo primero que percibe quien la usa y lo que le da a cada proyecto un sello propio.
        </Reveal>
        <Reveal as="p">
          Mi proyecto más personal es EDUCAN, una plataforma que conecta a dueños de mascotas con
          adiestradores confiables, que pueden mostrar su certificado para dar tranquilidad a cada familia.
          Incluye una tienda en línea y una comunidad donde los usuarios comparten su experiencia. Nació de
          algo que viví de cerca: no todas las personas encuentran a alguien que entienda de verdad a su mascota.
        </Reveal>
        <Reveal className="ab__stats">
          <div><CountUp to={PORTFOLIO.projects.length} /><span>proyectos documentados</span></div>
          <div><CountUp to={ALL_SKILLS.length} /><span>tecnologías y herramientas</span></div>
        </Reveal>
      </div>
    </section>
  );
}
