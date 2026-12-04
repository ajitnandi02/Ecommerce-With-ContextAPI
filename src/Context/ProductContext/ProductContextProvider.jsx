import { useEffect, useState } from "react";
import { ProductContext } from "./ProductContext";

export function ProductContextProvide({ children }) {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    async function getProductData() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.log(error);
      }
    }
    void getProductData();
  }, []);

  return (
    <>
      <ProductContext.Provider value={product}>
        {children}
      </ProductContext.Provider>
    </>
  );
}
