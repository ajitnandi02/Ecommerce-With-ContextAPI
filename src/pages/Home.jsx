import { useContext } from "react";
import ProductItem from "../components/ProductItem";
import { ProductContext } from "../Context/ProductContext/ProductContext";

const Home = () => {
  const product = useContext(ProductContext);

  return (
    <>
      <div>
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">Fresh finds for you</p>
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Discover our collection</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">Browse everyday essentials and find something you will love.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {product?.map((item) => <ProductItem key={item.id} product={item} />)}
        </div>
      </div>
    </>
  );
};

export default Home;
