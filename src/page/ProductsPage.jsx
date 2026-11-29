import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import Products from "../components/Products";

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const url = category
      ? `https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`
      : "https://fakestoreapi.com/products";

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("خطا در دریافت اطلاعات");
        return res.json();
      })
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="m-4">
      <section>
        {category && <Link to="/products"></Link>}

        {loading && (
          <p className="font-[JosefinSans] flex justify-center items-center text-4xl font-bold text-[#4f1a21]">
            Loading...
          </p>
        )}
        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="flex justify-center flex-wrap gap-4">
            {products.map((p) => (
              <Products key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
      
    </div>
  );
};

export default ProductsPage;
