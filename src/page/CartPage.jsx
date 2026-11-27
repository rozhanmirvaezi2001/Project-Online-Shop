import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../components/CartContext";

export const CartPage = () => {
  const { items, dispatch, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="font-[JosefinSans] text-2xl font-semibold text-[#4f1a21]">
          Your cart is empty!
        </h1>
        <Link
          to="/Products"
          className="rounded-full bg-[#4f1a21] px-6 py-3 font-[JosefinSans] text-sm font-semibold text-[#d9cdb4] transition hover:bg-[#484a2c]"
        >
          Continue Shopping...
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-[JosefinSans] w-250 text-2xl font-bold border-b border-[#4f1a21] text-[#4f1a21]">
          Shopping Cart ({totalItems})
        </h1>
      </div>

      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 rounded-2xl bg-[#efe8d8] p-3 shadow-sm ring-1 ring-[#4f1a21]/10"
          >
            <img
              src={item.image}
              className="h-20 w-20 rounded-xl bg-white object-contain p-2"
            />

            <div className="flex flex-1 flex-col gap-1">
              <h3 className="line-clamp-1 font-[JosefinSans] text-xl font-bold text-[#4f1a21]">
                {item.title}
              </h3>
              <span className="font-[JosefinSans] font-bold text-md text-[#484a2c]">
                ${Number(item.price).toFixed(2)}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    dispatch({ type: "DECREASE", payload: item.id })
                  }
                  className="h-7 w-7 rounded-full border border-[#4f1a21] text-[#4f1a21] transition hover:bg-[#4f1a21] hover:text-[#d9cdb4]"
                >
                  −
                </button>
                <span className="w-6 text-center font-[JosefinSans] font-bold text-[#4f1a21]">
                  {item.quantity}
                </span>
                <button
                  onClick={() =>
                    dispatch({ type: "INCREASE", payload: item.id })
                  }
                  className="h-7 w-7 rounded-full border border-[#4f1a21] text-[#4f1a21] transition hover:bg-[#4f1a21] hover:text-[#d9cdb4]"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <span className="font-[JosefinSans] text-xl font-bold text-[#4f1a21]">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              <button
                onClick={() => dispatch({ type: "REMOVE", payload: item.id })}
                className="font-[JosefinSans] text-md text-[#484a2c] font-bold hover:text-[#4f1a21]"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex ">
        <div className="mt-6  flex flex-col items-center justify-between rounded-2xl bg-[#4f1a21] px-6 py-4 text-[#d9cdb4]">
          <span className="font-[JosefinSans] font-bold text-lg">Total</span>
          <span className="font-[JosefinSans] text-2xl font-bold">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center gap-4 ml-100">
          <button
            onClick={() => navigate(-1)}
            className="rounded-full border font-[JosefinSans] w-30 px-6 py-3 text-md font-bold text-[#d9cdb4] bg-[#4f1a21] transition hover:bg-[#484a2c]"
          >
            Go Back
          </button>
          <Link
            to="/Products"
            className="w-50 rounded-full bg-[#4f1a21] font-[JosefinSans] px-6 py-3 text-center text-md font-bold text-[#d9cdb4] transition hover:bg-[#484a2c]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
};
