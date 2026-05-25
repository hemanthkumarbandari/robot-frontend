export default function ImagePlaceholder({ width = 120, height = 80, label = "Image", className = "" }) {
  return (
    <div
      className={`oli-img-placeholder ${className}`.trim()}
      style={{ width, height, minWidth: width, minHeight: height }}
      role="img"
      aria-label={label}
    >
      <span>{label}</span>
    </div>
  );
}
