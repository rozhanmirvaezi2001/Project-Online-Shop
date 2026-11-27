import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useCart } from "../components/CartContext";

const ProductDetailPage = () => {
  const { id } = useParams();
  const { dispatch } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("خطا در دریافت اطلاعات");
        return res.json();
      })
      .then((data) => {
        if (!data) throw new Error("محصول پیدا نشد");
        setProduct(data);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <p className="font-[JosefinSans] flex justify-center items-center text-4xl font-bold text-[#4F1A21]">
        {" "}
        Loading...
      </p>
    );
  if (error) return <p className="p-6">{error}</p>;

  return (
    <section className="p-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8 rounded-2xl bg-[#efe8d8] p-6 shadow-md">
        <div className="w-1/2 flex items-center justify-center rounded-xl p-6">
          <img
            src={product.image}
            className="img-detail h-72 object-contain"
          />
        </div>

        <div className="w-1/2 flex flex-col gap-3 mt-5">
          <h1 className="font-[JosefinSans] text-3xl font-bold text-[#4F1A21]">
            {product.title}
          </h1>
          <p className="text-sm text-[#484a2c]">
            ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
          </p>{" "}
          <span className="self-start rounded-full font-[JosefinSans] bg-[#484a2c] px-3 py-1 text-[12px] font-bold capitalize text-[#d9cdb4]">
            {product.category}
          </span>
          <p className="font-[Playfair] pr-2 text-justify text-[#484a2c]">
            {product.description}
          </p>
          <div className="mt-4 flex gap-37 ">
          <span className="font-[JosefinSans] text-[28px] font-bold text-[#4F1A21]">
            ${Number(product.price).toFixed(2)}
          </span>
          <button
            onClick={() => dispatch({ type: "ADD", payload: product })}
            className=" h-11 w-45  rounded-[18px] bg-[#4F1A21] font-[JosefinSans] text-[18px] font-bold text-[#D9CDB4] transition hover:bg-[#484a2c] active:scale-95"
          >
            Add to cart
          </button></div>
        </div>
      </div>

      <Link to="/products">
        <button className="w-40 h-12 mt-10 text-[#d9cdb4] bg-[#4f1a21] text-[18px] font-bold font-[JosefinSans] hover:bg-[#484a2c] rounded-xl hover:font-bold hover:text-shadow-lg/30">
        
          Back to products
        </button>
      </Link>
    </section>
  );
};

export default ProductDetailPage;
