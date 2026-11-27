import { Link } from "react-router-dom";
import { useCart } from "./CartContext";

const Products = ({ product }) => {
  const { image, title, description, price, id, category } = product;
  const { dispatch } = useCart();
  return (
    <>
      <div className="group flex w-full max-w-57.5 m-1 flex-col overflow-hidden rounded-2xl bg-[#efe8d8] shadow-md ring-1 ring-[#4f1a21]/10  hover:shadow-xl">
        <div className="relative p-4">
          <span className="absolute left-2 top-2 rounded-[25px] bg-[#484a2c] font-bold px-2.5 py-0.5 font-[JosefinSans] text-[12px]  capitalize  text-[#d9cdb4]">
            {category}
          </span>
          <img
            src={image}
            className="h-36 w-full object-contain transition duration-300 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col gap-1.5 p-3">
          <h3 className="line-clamp-1 min-h-6 font-[JosefinSans] font-bold text-[20px]  leading-6 text-[#4f1a21]">
            {title}
          </h3>
          <p className="line-clamp-2 min-h-9 font-[Playfair] text-[12px] font-bold text-[#484a2c]/80">
            {description}
          </p>

          <span className="mt-1 font-[JosefinSans] text-[18px] font-bold text-[#4f1a21]">
            ${Number(price).toFixed(2)}
          </span>

          <div className="mt-auto flex items-center gap-2 border-t border-[#4f1a21]/15 pt-3">
            <Link
              to={`/products/${id}`}
              className="flex h-9 flex-1 items-center justify-center rounded-full border  font-[JosefinSans] text-[14px] font-semibold bg-[#4f1a21] text-[#d9cdb4] transition hover:bg-[#484a2c] hover:text-[#d9cdb4]"
            >
              Details
            </Link>

            <button
              aria-label="Add to cart" onClick={() => dispatch({ type: "ADD", payload: product })}  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#4f1a21] text-[#d9cdb4] transition hover:bg-[#484a2c] active:scale-95"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

    
    </>
  );
};

export default Products;
