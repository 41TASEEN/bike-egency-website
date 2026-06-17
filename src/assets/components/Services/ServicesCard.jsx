const ServiceCard = ({
  icon: Icon,
  title,
  description,
}) => {
  return (
    <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 shadow-lg hover:-translate-y-2 transition duration-300">
      <Icon className="text-5xl text-orange-500 mb-5" />

      <h3 className="text-2xl font-semibold mb-3">
        {title}
      </h3>

      <p className="text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;