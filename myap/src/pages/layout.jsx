import React, { useState, memo } from "react";
import { ModeToggle } from "../components/mode-toggle";
import { useTranslation } from "react-i18next";
import { Link, Outlet, useNavigate } from "react-router-dom";
import img1 from "../assets/Group 1116606595.png";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { token } from "@/utils/token";

const Layout = () => {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lengthWish, setLengthWish] = useState(
    localStorage.getItem("favorites")
  );

  const navigate = useNavigate();

  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }

  return (
    <section>
      <header className="sticky top-0 w-full border-b border-gray-200 bg-white dark:bg-[#09090b] z-50">
        <section className="max-w-[1300px] mx-auto flex flex-wrap md:flex-nowrap justify-between items-center py-4 px-6 gap-4">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <img src={img1} alt="Logo" className="h-[40px] object-contain" />
          </Link>

          <button
            className="md:hidden p-2 rounded-md border border-gray-300 dark:border-gray-600"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-700 dark:text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          <nav
            className={`${
              menuOpen ? "flex" : "hidden"
            } flex-col md:flex-row md:flex md:items-center gap-4 text-[16px] font-medium w-full md:w-auto`}
          >
            <Link to="/" onClick={() => setMenuOpen(false)}>
              {t("header.hm")}
            </Link>
            <Link to="/concat" onClick={() => setMenuOpen(false)}>
              {t("header.cn")}
            </Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              {t("header.ab")}
            </Link>
            <Link to="/product" onClick={() => setMenuOpen(false)}>
              Product
            </Link>
            <Link to="/signup" onClick={() => setMenuOpen(false)}>
              {t("header.su")}
            </Link>
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Log in
            </Link>
          </nav>

          <section className="flex flex-wrap md:flex-nowrap items-center gap-4 w-full md:w-auto">
            <input
              type="text"
              className="h-[40px] w-full md:w-[220px] bg-[#F5F5F5] pl-[12px] rounded-md outline-none placeholder:text-gray-500"
              placeholder="What are you looking for?"
            />

            <section className="flex items-center gap-[12px] text-gray-700 dark:text-gray-300 flex-wrap">
              <Link to="/liked" aria-label="Liked items">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-heart hover:text-red-500 transition-colors"
                >
                  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                </svg>
              </Link>
              <div className="relative">
                <span className="text-white flex justify-center items-center text-[10px] w-[15px] absolute -left-6 -top-3 h-[15px] rounded-full bg-red-500"></span>
              </div>

              <Link to="/cart" aria-label="Shopping cart">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-shopping-cart hover:text-blue-500 transition-colors"
                >
                  <circle cx="8" cy="21" r="1" />
                  <circle cx="19" cy="21" r="1" />
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                </svg>
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="cursor-pointer">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-user hover:text-green-500 transition-colors"
                    >
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-48 bg-black text-white"
                >
                  <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                    <Link to="/profile" className="flex items-center gap-2">
                      <button className="flex items-center gap-2 cursor-pointer">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-user"
                        >
                          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                        Account
                      </button>
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-shopping-bag"
                    >
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z" />
                      <path d="M3 6h18" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                    My Order
                  </DropdownMenuItem>

                  <DropdownMenuItem className="flex items-center gap-2 cursor-pointer text-red-500">
                    <button
                      onClick={() => {
                        localStorage.removeItem("Token");
                        navigate("/login");
                      }}
                      className="flex items-center gap-2"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-log-out"
                      >
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                      </svg>
                      Log out
                    </button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </section>

            <Select onValueChange={TranslateClick}>
              <SelectTrigger className="w-[80px]">
                <SelectValue placeholder={i18n.language.toUpperCase()} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">
                  <section className="flex items-center gap-2">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/en/b/be/Flag_of_England.svg"
                      alt="English"
                      className="w-[25px] h-[20px] rounded-sm"
                    />
                    EN
                  </section>
                </SelectItem>
                <SelectItem value="ru">
                  <section className="flex items-center gap-2">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/en/f/f3/Flag_of_Russia.svg"
                      alt="Russian"
                      className="w-[25px] h-[20px] rounded-sm"
                    />
                    RU
                  </section>
                </SelectItem>
              </SelectContent>
            </Select>

            <ModeToggle />
          </section>
        </section>
      </header>
      <section>
        <Outlet className={"pt-[20px]"} />
      </section>
      <footer class="bg-black text-white py-8 px-4 md:h-[330px] pt-[70px] mt-[150px]">
        <div class="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
          <section>
            <p class="font-bold text-lg mb-2">{t("footer.a1")}</p>
            <br />
            <p>{t("footer.a2")}</p>
            <br />
            <p>{t("footer.a3")}</p>
            <br />
            <input
              type="text"
              placeholder={t("footer.a4")}
              class="mt-2 w-full px-3 py-2 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600"
            />{" "}
            <br />
          </section>

          <section>
            <p class="font-bold text-lg mb-2">{t("footer.b1")}</p> <br />
            <p>{t("footer.b2")}</p> <br />
            <p>{t("footer.b3")}</p> <br />
            <p>{t("footer.b4")}</p> <br />
          </section>

          <section>
            <p class="font-bold text-lg mb-2">{t("footer.c1")}</p> <br />
            <p>{t("footer.c2")}</p> <br />
            <p>{t("footer.c3")}</p> <br />
            <p>{t("footer.c4")}</p> <br />
            <p>{t("footer.c5")}</p> <br />
          </section>

          <section>
            <p class="font-bold text-lg mb-2">{t("footer.d1")}</p> <br />
            <p>{t("footer.d2")}</p> <br />
            <p>{t("footer.d3")}</p> <br />
            <p>{t("footer.d4")}</p> <br />
            <p>{t("footer.d5")}</p> <br />
          </section>

          <section>
            <p class="font-bold text-lg mb-2">{t("footer.e1")}</p> <br />
            <div class="flex space-x-4 mt-2">
              <button>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-facebook-icon lucide-facebook"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </button>
              <button>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-twitter-icon lucide-twitter"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </button>
              <button>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-instagram-icon lucide-instagram"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </button>
              <button>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-linkedin-icon lucide-linkedin"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </button>
            </div>
          </section>
        </div>
      </footer>
    </section>
  );
};

export default memo(Layout);
