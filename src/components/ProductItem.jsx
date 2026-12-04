const ProductItem = ({ product }) => {
  const { title, description, category, price, rating, image } = product;

  return (
    <>
      <div className="group w-full overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="relative flex h-64 items-center justify-center bg-slate-50 p-6">
          <span className="absolute left-4 top-4 rounded-full bg-indigo-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-700">
            Featured
          </span>
          <img
            src={image}
            className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
            alt={title}
          />
        </div>

        <div className="space-y-3 p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            {category}
          </p>
          <h2 className="line-clamp-2 min-h-12 text-base font-bold text-slate-800">
            {title}
          </h2>
          <p className="line-clamp-2 text-sm leading-6 text-slate-500">
            {description}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-amber-500">★ {rating?.rate}</span>
            <span className="text-xs text-slate-400">{rating?.count} reviews</span>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-3">
            <span className="text-xl font-extrabold text-slate-900">${price}</span>
            <button
              type="button"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductItem;
