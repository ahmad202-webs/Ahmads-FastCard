import React, { memo } from "react";

const Card1 = ({ img, price, info, style }) => {
  return (
    <section
      className={`w-[250px] h-[170px] border-solid border-[1px] border-gray items-center text-center md:mb-0 mb-[50px] ${style}`}
    >
      <img
        loading="lazy"
        className="md:ml-[95px] ml-[95px] mb-[10px] h-[60px] w-[60px] mt-[20px]"
        src={img}
        alt=""
      />
      <p className="text-2xl font-bold">{price}</p>
      <p>{info}</p>
    </section>
  );
};

export default memo(Card1);
