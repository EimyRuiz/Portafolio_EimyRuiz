// Texto partido en letras (cada una se anima por separado)
export default function SplitText({ as: Tag = "h2", text, className = "", ...rest }) {
  return (
    <Tag className={className} aria-label={text} {...rest}>
      {[...text].map((c, i) => (
        <span className="ln" aria-hidden="true" key={i}>
          <span className="ch" style={{ "--i": i }}>{c === " " ? " " : c}</span>
        </span>
      ))}
    </Tag>
  );
}
