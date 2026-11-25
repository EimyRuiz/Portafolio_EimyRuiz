export default function Footer() {
  return (
    <footer className="footer">
      <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> Eimy Juliana Ruiz Torres. Todos los derechos reservados.</p>
      <a className="btn btn--ghost" href="#inicio">Volver arriba</a>
    </footer>
  );
}
