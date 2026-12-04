import { useContext } from "react";
import ProductItem from "../components/ProductItem";
import { ProductContext } from "../Context/ProductContext/ProductContext";

const Product = () => {
  const product = useContext(ProductContext);

  return (
    <>
      <div>
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">Our store</p>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">All Products</h1>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {product?.map((item) => <ProductItem key={item.id} product={item} />)}
        </div>
      </div>
    </>
  );
};

export default Product;
