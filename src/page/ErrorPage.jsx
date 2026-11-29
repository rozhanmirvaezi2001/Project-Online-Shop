import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <>
      <section className="flex w-[50%] mx-75 flex-col -mt-10 items-center justify-center gap-6 px-4 text-center">
        <img className="rounded-4xl" src="src/assets/error/404.png" />
        <h1 className="font-bold text-[36px] -mt-5 font-[JosefinSans]  text-[#4f1a21]">
          Page not found
        </h1>
        <Link to="/">
          <button className="w-35 h-12 mt-5 mr-216 text-[#d9cdb4] bg-[#4f1a21] text-[18px] font-bold font-[JosefinSans] hover:bg-[#484a2c] rounded-xl hover:font-bold hover:text-shadow-lg/30">
            Go back
          </button>
        </Link>
      </section>
    </>
  );
};

export default ErrorPage;
