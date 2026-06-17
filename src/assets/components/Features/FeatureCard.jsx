const FeatureCard = ({
  title,
  description,
  image ,
  reverse,
}) => {
  return (
    <div
      className={`grid lg:grid-cols-2 gap-12 items-center ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <img
        src={image}
        alt={title}
        className="rounded-3xl shadow-xl"
      />

      <div>
        <h3 className="text-4xl font-bold mb-4">
          {title}
        </h3>

        <p className="text-slate-600 dark:text-slate-300">
          {description}
        </p>
      </div>
    </div>
  );
};

export default FeatureCard;