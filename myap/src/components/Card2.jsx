import React, { memo } from "react";

const Card2 = ({ img, name }) => {
  return (
    <section className="w-[150px] h-[135px] border-[1px] border-solid border-gray-300 hover:text-white hover:bg-[#DB4444] transition-color duration-200 hover:scale-108 delay-50">
      <img loading="lazy" className="w-[60px] h-[60px] ml-[40px] mt-[10px]" src={img} alt="" />
      <p className="text-2xl font-bold text-center mt-[10px]">{name}</p>
    </section>
  );
};

export default memo(Card2);
