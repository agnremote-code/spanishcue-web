import ele from "./material-ele.module.css";

/** One table or box and one ball per expression: the drawing teachers look for when they search the prepositions of place. */
const table = <g fill="none" stroke="#06152f" strokeWidth="4" strokeLinecap="round"><path d="M24 52h72" /><path d="M34 52v36M86 52v36" /></g>;
const box = (x: number, fill = "#dbe7ff") => <rect x={x} y="44" width="44" height="44" rx="4" fill={fill} stroke="#06152f" strokeWidth="4" />;
const ball = (x: number, y: number, r = 11) => <circle cx={x} cy={y} r={r} fill="#ffc936" stroke="#06152f" strokeWidth="3" />;
const scenes = [
  { name: "encima de", example: "La pelota está encima de la mesa.", art: <>{table}{ball(60, 38)}</> },
  { name: "debajo de", example: "La pelota está debajo de la mesa.", art: <>{table}{ball(60, 77)}</> },
  { name: "delante de", example: "La pelota está delante de la caja.", art: <>{box(38)}{ball(60, 77, 14)}</> },
  { name: "detrás de", example: "La pelota está detrás de la caja.", art: <>{ball(60, 40, 14)}{box(38)}</> },
  { name: "al lado de", example: "La pelota está al lado de la caja.", art: <>{box(22)}{ball(88, 77)}</> },
  { name: "entre", example: "La pelota está entre las dos cajas.", art: <><g transform="translate(-34 0)">{box(38)}</g><g transform="translate(34 0)">{box(38)}</g>{ball(60, 77)}</> },
  { name: "dentro de", example: "La pelota está dentro de la caja.", art: <><path d="M34 44v44h52V44" fill="#dbe7ff" stroke="#06152f" strokeWidth="4" strokeLinejoin="round" />{ball(60, 73)}</> },
  { name: "fuera de", example: "La pelota está fuera de la caja.", art: <><path d="M14 44v44h52V44" fill="#dbe7ff" stroke="#06152f" strokeWidth="4" strokeLinejoin="round" />{ball(96, 77)}</> },
];

export default function PlaceDrawings() {
  return (
    <ul className={ele.places} aria-label="Preposiciones de lugar con dibujos">
      {scenes.map((scene) => (
        <li key={scene.name}>
          <svg viewBox="0 0 120 96" role="img" aria-label={scene.example}>{scene.art}</svg>
          <b>{scene.name}</b>
          <span>{scene.example}</span>
        </li>
      ))}
    </ul>
  );
}
