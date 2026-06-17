const SectionTitle = ({
  title,
  subtitle,
  center = true,
}) => {
  return (
    <div
      className={`mb-12 ${
        center ? "text-center" : "text-left"
      }`}
    >
      <p className="text-orange-500 font-semibold uppercase tracking-wider mb-2">
        {subtitle}
      </p>

      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;