import { Link } from "react-router-dom";

const ContactUsPage = () => {
  return (
    <>
      <section className="contact w-90 flex flex-col items-center  gap-4 px-4 py-10 text-center font-[JosefinSans] text-[#4f1a21]">
        <h1 className="text-[#4f1a21] font-[JosefinSans] border-b-2 text-[46px] font-bold text-shadow-lg/30">
          Contact Us
        </h1>
        <p className="text-[#484a2c] text-justify font-bold font-[Playfair] text-[16px]">
          Email : info@onlineshop.com
        </p>
        <p className="text-[#484a2c]  text-justify font-bold font-[Playfair] text-[16px]">
          Phone : +98 919 000 0000
        </p>
        <p className="text-[#484a2c]  text-justify font-bold font-[Playfair] text-[16px]">
          Address : Tehran, Iran
        </p>
      </section>
      <Link to="/">
        <button className="w-35 h-12 mt-10 ml-35 text-[#d9cdb4] bg-[#4f1a21] text-[18px] font-bold font-[JosefinSans] hover:bg-[#484a2c] rounded-xl hover:font-bold hover:text-shadow-lg/30">
          Go back
        </button>
      </Link>
    </>
  );
}; 

export default ContactUsPage;
