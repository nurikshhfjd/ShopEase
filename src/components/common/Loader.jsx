export default function Loader({ label = "Загрузка..." }) {
  return <p className="common-state" role="status"><span className="common-spinner" aria-hidden="true" />{label}</p>;
}
