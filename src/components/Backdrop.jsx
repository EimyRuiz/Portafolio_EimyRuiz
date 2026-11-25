import ScrollProgress from "./ScrollProgress";
import Cursor from "./Cursor";

export default function Backdrop() {
  return (
    <>
      <ScrollProgress />
      <div className="grain" aria-hidden="true" />
      <Cursor />
    </>
  );
}
