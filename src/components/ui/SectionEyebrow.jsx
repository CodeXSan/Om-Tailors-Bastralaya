function SectionEyebrow({ children, centered = false, light = false }) {
  return (
    <div
      className={`eyebrow ${centered ? "justify-center" : ""} ${
        light ? "eyebrow-light" : ""
      }`}
    >
      <span className="eyebrow-line" />
      {children}
      {centered && <span className="eyebrow-line" />}
    </div>
  );
}

export default SectionEyebrow;
