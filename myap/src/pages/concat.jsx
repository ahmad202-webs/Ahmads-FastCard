import React, { memo } from "react";
import { useTranslation } from "react-i18next";

const Concat = () => {
  const { t } = useTranslation();

  return (
    <section className="px-4 py-10">
      <section className="flex flex-col md:flex-row justify-center gap-6 md:gap-[50px] mt-[50px]">
        <section className="w-full md:w-[350px] h-[450px] md:h-[443px] pl-6 pt-6 shadow-[0_10px_25px_rgba(0,0,0,0.2)] rounded-[6px]">
          <section className="flex gap-5 items-center">
            <button className="w-[60px] h-[60px] rounded-full bg-[#DB4444] flex items-center justify-center hover:bg-[#DB4434] transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
            </button>
            <p className="text-2xl md:text-3xl font-bold">{t("contact.a1")}</p>
          </section>

          <p className="mt-5 text-lg">{t("contact.a2")}</p>
          <hr className="border-[1px] border-gray-300 border-solid w-[90%] mt-7 mb-[-20px]" />

          <section className="flex gap-5 items-center mt-12">
            <button className="w-[60px] h-[60px] rounded-full bg-[#DB4444] flex items-center justify-center hover:bg-[#DB4434] transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-mail-icon lucide-mail"
              >
                <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                <rect x="2" y="4" width="20" height="16" rx="2" />
              </svg>
            </button>
            <p className="text-2xl md:text-3xl font-bold">{t("contact.a3")}</p>
          </section>

          <p className="mt-5 text-lg">{t("contact.a2")}</p>
          <p className="mt-3 text-lg">{t("contact.a2")}</p>
        </section>

        <section className="w-full md:w-[800px] h-[500px] md:h-[443px] pl-6 pt-6 shadow-[0_10px_25px_rgba(0,0,0,0.2)] rounded-[6px]">
          <section className="flex flex-col md:flex-row gap-4 md:gap-5">
            <input
              type="text"
              className="w-full md:ml-0 ml-[-10px] md:w-[220px] h-[50px] rounded-[6px] border border-gray-400 pl-4 text-xl"
              placeholder="Name"
            />
            <input
              type="text"
              className="w-full md:ml-0 ml-[-10px] md:w-[220px] h-[50px] rounded-[6px] border border-gray-400 pl-4 text-xl"
              placeholder="Email"
            />
            <input
              type="text"
              className="w-full md:ml-0 ml-[-10px] md:w-[220px] h-[50px] rounded-[6px] border border-gray-400 pl-4 text-xl"
              placeholder="Phone"
            />
          </section>

          <section className="mt-6">
            <input
              className="w-full md:ml-0 ml-[-10px] md:w-[700px] h-[250px] rounded-[6px] border border-gray-400 pl-4 pt-2"
              type="text"
              placeholder="Your Message"
            />
          </section>
        </section>
      </section>
    </section>
  );
};

export default memo(Concat);
