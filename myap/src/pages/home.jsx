import React, { useEffect, useState, memo } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import appleLogo from "../assets/1126a357e5011a6f245df4c38eae015c7c9ccbe7.png";
import iphoneImg from "../assets/hero_endframe__cvklg0xk3w6e_large 2.png";
import { data, Link, useNavigate } from "react-router-dom";
import { Eye, Star, ToyBrickIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Card2 from "@/components/Card2";
import img1 from "../assets/Category-CellPhone.png";
import img2 from "../assets/Category-Computer.png";
import img4 from "../assets/Category-Headphone.png";
import img5 from "../assets/Category-Gamepad.png";
import img6 from "../assets/Frame 694.png";
import { useTranslation } from "react-i18next";
import Card3 from "@/components/Card3";
import img7 from "../assets/Frame 684.png";
import img8 from "../assets/Frame 685.png";
import img9 from "../assets/Frame 686.png";
import img10 from "../assets/Frame 687.png";
import Card4 from "@/components/Card4";
import { baseApi, token } from "@/utils/token";
import { GetProduct } from "@/recurses/ProductSlice";
import { useDispatch, useSelector } from "react-redux";
import { GetCategory } from "@/recurses/CategorySlice";
import { PostCartSlice } from "@/recurses/CartSlice";
const Home = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();







  const [time, setTime] = useState(new Date());

  let products = useSelector((store) => store.productsl.product);
  let category = useSelector((store) => store.categorysl.category);
 console.log(category);
 
  let dispatch = useDispatch();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("Token");
    if (!token) {
      navigate("/login");
    }
    dispatch(GetProduct())
    dispatch(GetCategory())
  }, [dispatch]);


  return (
    <section>
      <section className="md:mt-[100px] md:ml-[50px] md:text-start text-center md:mb-0 mb-[50px] mt-[50px]">
        <section>
          {category &&
            category.map((elem) => {
              return (
                <section>
                  <h1 className="cursor-pointer text-[18px] mb-[10px]">
                    {elem.categoryName}
                  </h1>
                </section>
              );
            })}
        </section>
      </section>
      <section className="md:ml-[280px] md:mt-[-510px]">
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            bulletClass:
              "swiper-pagination-bullet border border-gray-400 bg-gray-400 opacity-50",
            bulletActiveClass:
              "swiper-pagination-bullet-active bg-red-600 border-red-600 opacity-100",
          }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="rounded-l shadow-lg h-[500px] bg-black md:w-[1200px]"
        >
          <SwiperSlide>
            <section className="flex flex-col md:flex-row items-center justify-center md:gap-[200px] h-full px-6 md:px-10">
              <section className="flex flex-col gap-4 md:gap-6 max-w-md md:max-w-none text-center md:text-left">
                <section className="flex items-center justify-center md:justify-start gap-3">
                  <img
                    loading="lazy"
                    src={appleLogo}
                    alt="Apple Logo"
                    className="w-12 md:w-15"
                  />
                  <p className="text-white text-base md:text-lg font-normal">
                    iPhone 14 Series
                  </p>
                </section>
                <h2 className="text-white text-3xl md:text-[3.5rem] font-semibold leading-tight">
                  Up to 10% <br /> off Voucher
                </h2>
                <a className="inline-flex items-center text-white font-medium underline underline-offset-4 hover:text-gray-300 transition justify-center md:justify-start">
                  Shop Now
                  <svg
                    className="ml-2 w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </a>
              </section>

              <section className="mt-6 md:mt-0">
                <img
                  loading="lazy"
                  src={iphoneImg}
                  alt="iPhone"
                  className="h-[220px] md:h-[320px] object-contain mx-auto"
                />
              </section>
            </section>
          </SwiperSlide>
          <SwiperSlide>
            <section className="flex flex-col md:flex-row items-center justify-center md:gap-[200px] h-full px-6 md:px-10">
              <section className="flex flex-col gap-4 md:gap-6 max-w-md md:max-w-none text-center md:text-left">
                <section className="flex items-center justify-center md:justify-start gap-3">
                  <img
                    loading="lazy"
                    src={appleLogo}
                    alt="Apple Logo"
                    className="w-12 md:w-15"
                  />
                  <p className="text-white text-base md:text-lg font-normal">
                    iPhone 14 Series
                  </p>
                </section>
                <h2 className="text-white text-3xl md:text-[3.5rem] font-semibold leading-tight">
                  Up to 10% <br /> off Voucher
                </h2>
                <a className="inline-flex items-center text-white font-medium underline underline-offset-4 hover:text-gray-300 transition justify-center md:justify-start">
                  Shop Now
                  <svg
                    className="ml-2 w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6"></path>
                  </svg>
                </a>
              </section>

              <section className="mt-6 md:mt-0">
                <img
                  loading="lazy"
                  src={iphoneImg}
                  alt="iPhone"
                  className="h-[220px] md:h-[320px] object-contain mx-auto"
                />
              </section>
            </section>
          </SwiperSlide>
        </Swiper>
      </section>

      <section className="flex flex-col md:flex-row items-center justify-start gap-10 mt-[100px] md:ml-[100px]">
        <section className="mr-[150px]">
          <p className="text-5xl font-bold md:ml-0 ml-[150px]">Flash Sales</p>
        </section>
        <section className="flex flex-col items-center">
          <p className="uppercase text-black text-xl font-bold">hour </p>
          <p className="text-4xl font-bold text-gray-800">{time.getHours()}</p>
        </section>
        <section className="flex flex-col items-center">
          <p className="uppercase text-xl font-bold">minute</p>
          <p className="text-4xl font-bold text-gray-800">
            {time.getMinutes()}
          </p>
        </section>
        <section className="flex flex-col items-center">
          <p className="uppercase text-xl font-bold">second</p>
          <p className="text-4xl font-bold text-gray-800">
            {time.getSeconds()}
          </p>
        </section>
      </section>

      <section className="md:flex justify-center gap-[60px] mt-[100px] flex-wrap md:ml-0 ml-[20px]">
        {products &&
          products.length > 0 &&
          products.map((elem) => (
            <section
              key={elem.id}
              className="group relative bg-card rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-[1.02] w-[350px] md:mb-0 mb-[50px]"
            >
              <section className="relative">
                <img
                  loading="lazy"
                  className="w-full h-[200px] md:h-[250px] object-cover"
                  src={`https://store-api.softclub.tj/images/${elem.image}`}
                  alt={elem.productName}
                />

                <section className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link to={`/info/${elem.id}`}>
                    <Eye className="text-white w-10 h-10 hover:scale-110 transition-transform duration-200 cursor-pointer" />
                  </Link>
                </section>

                <button
                  onClick={() => dispatch(PostCartSlice(elem.id))}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground py-2 px-4 rounded-md text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black cursor-pointer w-full"
                >
                  {t("home.a1")}
                </button>
              </section>

              <section className="p-4 text-start">
                <h1 className="text-lg font-semibold mb-1">
                  {elem.productName}
                </h1>
                <section className="flex justify-start items-center gap-2 mb-1">
                  <p className="text-lg font-bold text-foreground">
                    {elem.discountPrice} ₽
                  </p>
                  <p className="text-gray-400 line-through text-sm">
                    {elem.price} ₽
                  </p>
                </section>
                <section className="flex justify-start gap-[2px] text-yellow-400">
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                </section>
              </section>
            </section>
          ))}
      </section>

      <section className="mt-[100px] flex flex-col md:flex-row md:justify-around md:gap-[150px] items-center text-center md:text-left">
        <section className="mb-[30px] md:mb-0">
          <section className="flex justify-center md:justify-start gap-[10px]">
            <section className="w-[30px] h-[50px] bg-[#DB4444] rounded-[5px]" />
            <p className="text-[#DB4444] text-xl font-bold mt-[10px]">
              {t("home.a6")}
            </p>
          </section>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold mt-[20px]">
            {t("home.a5")}
          </p>
        </section>

        <section className="flex justify-center md:justify-start gap-[20px]">
          <button className="w-[50px] h-[50px] rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#000000"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-left"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
          </button>
          <button className="w-[50px] h-[50px] rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#000000"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-right"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </section>
      </section>

      <section className="flex flex-wrap justify-center gap-[20px] md:gap-[50px] mt-[50px]">
        <Card2 img={img1} name="Phones" />
        <Card2 img={img2} name="Computers" />
        <Card2 img={img5} name="SmartWatch" />
        <Card2 img={img4} name="Camera" />
        <Card2 img={img5} name="Head" />
        <Card2 img={img1} name="Gaming" />
      </section>

      <section className="mt-[100px] flex flex-col md:flex-row md:justify-around md:gap-[150px] items-center text-center md:text-left">
        <section className="mb-[30px] md:mb-0">
          <section className="flex justify-center md:justify-start gap-[10px]">
            <section className="w-[30px] h-[50px] bg-[#DB4444] rounded-[5px]" />
            <p className="text-[#DB4444] text-xl font-bold mt-[10px]">
              {t("home.a4")}
            </p>
          </section>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold mt-[20px]">
            {t("home.a3")}
          </p>
        </section>

        <section className="flex justify-center md:justify-start gap-[20px]">
          <button className="w-[150px] h-[50px] rounded-[10px] bg-[#DB4444] flex items-center justify-center text-white text-xl">
            {t("home.a2")}
          </button>
        </section>
      </section>

      <section className="md:flex justify-center gap-[60px] mt-[100px] flex-wrap md:ml-0 ml-[20px]">
        {products &&
          products.length > 0 &&
          products.map((elem) => (
            <section
              key={elem.id}
              className="group relative bg-card rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-[1.02] w-[350px] md:mb-0 mb-[50px]"
            >
              <section className="relative">
                <img
                  className="w-full h-[200px] md:h-[250px] object-cover"
                  loading="lazy"
                  src={`https://store-api.softclub.tj/images/${elem.image}`}
                  alt={elem.productName}
                />

                <section className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link to={`/info/${elem.id}`}>
                    <Eye className="text-white w-10 h-10 hover:scale-110 transition-transform duration-200 cursor-pointer" />
                  </Link>
                </section>

                <button
                  onClick={() => dispatch(PostCartSlice(elem.id))}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground py-2 px-4 rounded-md text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black cursor-pointer w-full"
                >
                  {t("home.a1")}
                </button>
              </section>

              <section className="p-4 text-start">
                <h1 className="text-lg font-semibold mb-1">
                  {elem.productName}
                </h1>
                <section className="flex justify-start items-center gap-2 mb-1">
                  <p className="text-lg font-bold text-foreground">
                    {elem.discountPrice} ₽
                  </p>
                  <p className="text-gray-400 line-through text-sm">
                    {elem.price} ₽
                  </p>
                </section>
                <section className="flex justify-start gap-[2px] text-yellow-400">
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                </section>
              </section>
            </section>
          ))}
      </section>

      <section className="mt-[100px]">
        <Card3 img={img6} />
      </section>

      <section className="mt-[100px] flex flex-col md:flex-row md:justify-around md:gap-[150px] items-center text-center md:text-left">
        <section className="mb-[30px] md:mb-0">
          <section className="flex justify-center md:justify-start gap-[10px]">
            <section className="w-[30px] h-[50px] bg-[#DB4444] rounded-[5px]" />
            <p className="text-[#DB4444] text-xl font-bold mt-[10px]">
              {t("home.a4")}
            </p>
          </section>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold mt-[20px]">
            {t("home.a10")}
          </p>
        </section>

        <section className="flex justify-center md:justify-start gap-[20px]"></section>
      </section>

      <section className="md:flex justify-center gap-[60px] mt-[100px] flex-wrap md:ml-0 ml-[20px]">
        {products &&
          products.length > 0 &&
          products.map((elem) => (
            <section
              key={elem.id}
              className="group relative bg-card rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-[1.02] w-[350px] md:mb-0 mb-[50px]"
            >
              <section className="relative">
                <img
                  className="w-full h-[200px] md:h-[250px] object-cover"
                  loading="lazy"
                  src={`https://store-api.softclub.tj/images/${elem.image}`}
                  alt={elem.productName}
                />

                <section className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link to={`/info/${elem.id}`}>
                    <Eye className="text-white w-10 h-10 hover:scale-110 transition-transform duration-200 cursor-pointer" />
                  </Link>
                </section>

                <button
                  onClick={() => dispatch(PostCartSlice(elem.id))}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground py-2 px-4 rounded-md text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black cursor-pointer w-full"
                >
                  {t("home.a1")}
                </button>
              </section>

              <section className="p-4 text-start">
                <h1 className="text-lg font-semibold mb-1">
                  {elem.productName}
                </h1>
                <section className="flex justify-start items-center gap-2 mb-1">
                  <p className="text-lg font-bold text-foreground">
                    {elem.discountPrice} ₽
                  </p>
                  <p className="text-gray-400 line-through text-sm">
                    {elem.price} ₽
                  </p>
                </section>
                <section className="flex justify-start gap-[2px] text-yellow-400">
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                  <Star />
                </section>
              </section>
            </section>
          ))}
      </section>

      <section className="flex justify-center mt-[50px]">
        <button className="w-[200px] h-[50px] rounded-[10px] bg-[#DB4444] text-white text-xl">
          {t("home.a2")}
        </button>
      </section>

      <section className="flex flex-col md:flex-row justify-center gap-10 md:gap-[50px] mt-[50px] md:mt-[100px] px-4 md:px-0">
        <img
          src={img7}
          alt=""
          className="w-full md:w-auto object-contain h-[618px]"
        />

        <section className="flex flex-col gap-10 md:gap-[50px] md:mt-0 mt-[-100px]">
          <img src={img8} alt="" className="w-full md:w-auto object-contain" />

          <section className="flex flex-col sm:flex-row gap-5 md:gap-[30px]">
            <img
              src={img9}
              alt=""
              className="w-full sm:w-1/2 md:w-auto object-contain"
            />
            <img
              src={img10}
              alt=""
              className="w-full sm:w-1/2 md:w-auto object-contain"
            />
          </section>
        </section>
      </section>
      <section className="md:flex justify-center gap-[40px] mt-[100px]">
        <Card4 />
        <Card4 />
        <Card4 />
      </section>
    </section>
  );
};

export default memo(Home);
