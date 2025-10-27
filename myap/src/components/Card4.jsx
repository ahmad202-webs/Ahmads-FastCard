import React from 'react'
import img1 from "../assets/Services (5).png"
import { useTranslation } from 'react-i18next';
const Card4 = () => {
      const { t } = useTranslation();
  return (
    <section className='text-center w-[300px] md:ml-0 ml-[50px] md:mb-0 mb-[50px]'>
          <img className='md:ml-[100px] mb-[10px] ml-[100px]' src={img1} alt="" />
          <p>{ t("home.a11") }</p>
          <p>{ t("home.a12") }</p>
    </section>
  )
}

export default Card4
