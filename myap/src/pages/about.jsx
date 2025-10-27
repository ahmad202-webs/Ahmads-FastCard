import React, { memo } from "react";
import img1 from "../assets/Side Image.png";
import Card1 from "@/components/Card1";
import img2 from "../assets/Services.png";
import img3 from "../assets/Services (3).png";
import img4 from "../assets/Services (1).png";
import img5 from "../assets/Services (4).png";
import img6 from "../assets/Frame 874.png";
import img7 from "../assets/Frame 888.png"
import img8 from "../assets/Frame 887.png"
import img9 from "../assets/Frame 889.png"
import { useTranslation } from "react-i18next";
import Card4 from "@/components/Card4";
const About = () => {
  const { t, i18n } = useTranslation();

  return (
    <section>
      <section className="md:flex md:justify-center gap-[120px] mt-[100px]">
        <section>
          <p className="text-5xl font-semibold md:text-start text-center">
            {t("about.1")}
          </p>
          <br className="md:block hidden" />
          <br className="" />
          <p className="text-lg md:text-start text-center">
            Launced in 2015, Exclusive is South Asia’s premier online shopping{" "}
            <br className="md:block hidden" />
            makterplace with an active presense in Bangladesh. Supported{" "}
            <br className="md:block hidden" /> by wide range of tailored
            marketing, data and service solutions,{" "}
            <br className="md:block hidden" /> Exclusive has 10,500 sallers and
            300 br className='md:block hidden'ands and serves 3{" "}
            <br className="md:block hidden" /> millioons customers across the
            region.{" "}
          </p>
          <br className="" />
          <p className="text-lg md:text-start text-center">
            Exclusive has more than 1 Million products to offer, growing at a{" "}
            <br className="md:block hidden" />
            very fast. Exclusive offers a sectionerse assotment in categories{" "}
            <br className="md:block hidden" />
            ranging from consumer.
          </p>
        </section>
        <br className="md:hidden block" />
        <img src={img1} alt="" />
      </section>

      <section className="md:flex justify-center gap-[50px] mt-[100px] mb-[20px] md:ml-0 ml-[75px]">
        <Card1 img={img2} price="10.5k" info="Sallers active our site" />
        <Card1
          img={img3}
          price="33k"
          info="Sallers active our site"
          style="bg-[#DB4444] text-white"
        />
        <Card1 img={img4} price="45.5k" info="Sallers active our site" />
        <Card1 img={img5} price="23k" info="Sallers active our site" />
      </section>

      <section className="md:flex justify-center gap-[100px] mt-[100px]">
        <img className="md:mb-0 mb-[100px]" src={img7} alt="" />
        <img className="md:mb-0 mb-[100px]" src={img8} alt="" />
        <img className="md:mb-0 mb-[100px]" src={img9} alt="" />
      </section>
      <section className="md:flex justify-center gap-[40px] mt-[100px]">
        <Card4 />
        <Card4 />
        <Card4 />
      </section>
    </section>
  );
};

export default memo(About);
