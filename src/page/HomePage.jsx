// کدهای استفاده شده برای سوئیپر بنر مطابق کد های خود سایت سوئیپر هست

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";


const categories = [
  { value: "women's clothing", name: "womens-clothing" },
  { value: "men's clothing", name: "mens-clothing" },
  { value: "jewelery", name: "jewelry" },     
  { value: "electronics", name: "technology" }, 
];

const HomePage = () => {
  return (
    <>
 <SearchBar/>

   {/* icon */}

       <div className="flex gap-6 justify-start ml-45 items-center mb-15 -mt-5">
        {categories.map((c) => (
          <Link
            key={c.value}
            to={`/products?category=${encodeURIComponent(c.value)}`}
            className="group"
          >
            <img
              className="group-hover:hidden rounded-2xl w-14"
              src={`src/assets/hover1/icons-burgundy_${c.name}.png`}
              alt={c.value}
            />
            <img
              className="group-hover:flex hidden rounded-2xl w-14"
              src={`src/assets/hover2/icons-olive_${c.name}.png`}
              alt={c.value}
            />
          </Link>
        ))}
      </div>
 
{/* end of icon */}

      {/* swiper banner */}
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src="src/assets/banner/1794490657626.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="src/assets/banner/woman.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="src/assets/banner/man.jpg" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="src/assets/banner/laptop.jpg" />
        </SwiperSlide>
      </Swiper>

      {/* end of swiper banner */}

   
    </>
  );
};

export default HomePage;
