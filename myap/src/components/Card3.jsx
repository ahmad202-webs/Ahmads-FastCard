import React, { memo } from "react";
import { useTranslation } from "react-i18next";

const Card3 = ({ img }) => {
  const { t } = useTranslation();

  return (
    <section className="w-[90%] md:w-[85%] mx-auto bg-black rounded-lg flex flex-col md:flex-row items-center justify-between p-8 md:p-12 gap-8 overflow-hidden relative">
      <section className="flex flex-col items-center md:items-start text-center md:text-left text-white max-w-lg">
        <p className="text-[#00FF66] text-xl mb-2">{t("home.a6")}</p>
        <p className="text-3xl sm:text-4xl md:text-6xl font-semibold mb-6 leading-tight">
          {t("home.a8")}
        </p>

        <section className="flex flex-wrap justify-center md:justify-start gap-4 mb-8">
          {[
            { num: "23", label: "Hours" },
            { num: "05", label: "Days" },
            { num: "59", label: "Minutes" },
            { num: "58", label: "Seconds" },
          ].map((item, idx) => (
            <section
              key={idx}
              className="w-[65px] h-[65px] bg-white text-black rounded-full flex flex-col items-center justify-center shadow-md"
            >
              <p className="text-lg font-bold leading-tight">{item.num}</p>
              <p className="text-xs font-semibold">{item.label}</p>
            </section>
          ))}
        </section>

        <button className="bg-[#00FF66] w-[180px] h-[50px] text-black rounded-[6px] font-semibold hover:bg-[#00cc55] transition-all duration-300">
          {t("home.a9")}
        </button>
      </section>

      <section className="w-full md:w-[45%] flex justify-center">
        <img
          src={img}
          alt="Promo"
          className="w-[300px] sm:w-[400px] md:w-[500px] object-contain brightness-200"
        />
      </section>
    </section>
  );
};

export default memo(Card3);
