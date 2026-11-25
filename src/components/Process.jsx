import Reveal from "./Reveal";
import Sprig from "./Sprig";
import { PROCESS } from "@/data/portfolio";
import { pad } from "@/lib/utils";

export default function Process() {
  return (
    <section className="proc" id="proceso" aria-labelledby="proceso-titulo">
      <i className="disc proc__disc" aria-hidden="true" />
      <i className="disc proc__disc2" aria-hidden="true" />
      <Sprig className="proc__sprig" />
      <Sprig className="proc__sprig2" />
      <svg className="proc__orbit" viewBox="0 0 400 160" fill="none" aria-hidden="true"><ellipse cx="200" cy="40" rx="190" ry="78" transform="rotate(8 200 40)" /></svg>
      <svg className="proc__curve" viewBox="0 0 300 140" fill="none" aria-hidden="true"><path d="M0 60 C 60 120 130 110 170 70 C 210 30 270 0 290 30 C 300 60 240 110 190 136" /></svg>
      <i className="sph proc__s1" aria-hidden="true" /><i className="sph proc__s2" aria-hidden="true" />
      <i className="sph sph--wine proc__s3" aria-hidden="true" /><i className="sph proc__s4" aria-hidden="true" />

      <Reveal as="p" className="proc__label">Cómo trabajo</Reveal>
      <div className="proc__body">
        <Reveal as="h2" className="st" id="proceso-titulo">Proceso</Reveal>
        <ol className="proc__list">
          {PROCESS.map((s, i) => (
            <Reveal as="li" key={s.title} style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="proc__n">{pad(i + 1)}</span>
              <b>{s.title}</b>
              <span className="proc__t">{s.text}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
