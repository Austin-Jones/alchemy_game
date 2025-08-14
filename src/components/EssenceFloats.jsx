function EssenceFloats({ items }) {
  return items.map(({ id, amount, dx }) => (
    <span
      key={id}
      className="essence-float"
      style={{ ['--dx']: `${dx}px` }}
    >
      +{amount} Essence ✧
    </span>
  ));
}
export default EssenceFloats;