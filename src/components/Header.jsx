import { Link } from "react-router-dom";
import { useCart } from "./CartContext";

const Header = () => {
  const { totalItems } = useCart();

  return (
    <>
      <header className="font-[JosefinSans] z-50 fixed left-1/2 -translate-1/2 top-12 w-[80%] h-16 bg-[#4F1A21] rounded-2xl flex justify-around items-center leading-16 ">
        <div className="w-[40%] flex justify-around items-center text-[20px] text-[#d9cdb4] gap-7 font-bold ">
          <div className="  hover:text-[#666940]  hover:text-shadow-sm/30">
            <Link to={"/"}> Home</Link>
          </div>
          <div className="  hover:text-[#666940]  hover:text-shadow-sm/30">
            <Link to={"/Products"}>Products</Link>
          </div>
          <div className=" hover:text-[#666940]  hover:text-shadow-sm/30">
            <Link to={"/AboutUs"}>About Us</Link>
          </div>
          <div className=" hover:text-[#666940]  hover:text-shadow-sm/30">
           <Link to={"/ContactUs"}> Contact Us</Link>
          </div>
        </div>

        <div className="flex justify-around items-center mx-15  "></div>

        <div className="flex justify-around items-center gap-5 ">
          <div>
            <Link to={"/Cart"} className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 24 24"  fill="#d9cdb4" class="size-6 hover:fill-[#5b5e38] " >
                <path
                  fill-rule="evenodd"
                  d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 0 0 4.25 22.5h15.5a1.875 1.875 0 0 0 1.865-2.071l-1.263-12a1.875 1.875 0 0 0-1.865-1.679H16.5V6a4.5 4.5 0 1 0-9 0ZM12 3a3 3 0 0 0-3 3v.75h6V6a3 3 0 0 0-3-3Zm-3 8.25a3 3 0 1 0 6 0v-.75a.75.75 0 0 1 1.5 0v.75a4.5 4.5 0 1 1-9 0v-.75a.75.75 0 0 1 1.5 0v.75Z"
                  clip-rule="evenodd"
                />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d9cdb4] px-1 text-xs  font-bold font-[JosefinSans] text-[#484a2c]">{totalItems }</span>
            )}
            </Link>
          </div>
          <button className="bg-[#d9cdb4] text-[#4F1A21]  hover:bg-[#484a2c] hover:text-[#d9cdb4] shadow-lg/30 h-10 leading-10 w-18 font-bold  rounded-[10px] text-[20px] ">
            <Link to={"/Login"}> Login </Link>
          </button>
        </div>
        
      </header>
    </>
  );
};
export default Header;
