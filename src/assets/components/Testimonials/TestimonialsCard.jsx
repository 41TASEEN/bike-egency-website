const TestimonialsCard = ({
  image,
  name,
  review,
}) => {
  return (
    <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-lg">
      <img
        src={image}
        alt={name}
        className="h-16 w-16 rounded-full object-cover"
      />

      <h3 className="mt-4 text-xl font-bold">
        {name}
      </h3>

      <p className="mt-4 text-slate-600 dark:text-slate-300">
        "{review}"
      </p>
    </div>
  );
};

export default TestimonialsCard;