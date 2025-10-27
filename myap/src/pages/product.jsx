import React, { useEffect, useState } from "react";
import { GetBrendById, GetProduct, MaxPrice } from "@/recurses/ProductSlice";
import { useDispatch, useSelector } from "react-redux";
import { Eye } from "lucide-react";
import { GetCategory } from "@/recurses/CategorySlice";
import Star from "@/components/Star";
import { PostCartSlice } from "@/recurses/CartSlice";
import { GetBrands } from "@/recurses/BrandSlice"; 
import { GetCategoryById } from "@/recurses/ProductSlice"; 
import { Link } from "react-router-dom";
const Product = () => {
  const [max, setmax] = useState(2000);
  const [min, setmin] = useState(10);
  const products = useSelector((store) => store.productsl.product);
  const category = useSelector((store) => store.categorysl.category);
  const brand = useSelector((store) => store.brandsl.brand);
  let [idx,setidx] = useState(null)
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(GetProduct());
    dispatch(GetCategory());
    dispatch(GetBrands());
  }, [dispatch])


  return (
    <div className="mt-[100px] flex flex-col md:flex-row gap-[140px] p-6">
      <section className="md:w-[300px] space-y-6">
        <section>
          <p className="text-lg font-semibold border-b pb-2 cursor-pointer">
            Category
          </p>
        </section>
        <p
          className="cursor-pointer text-lg text-red-600"
          onClick={() => dispatch(GetProduct())}
        >
          All Products
        </p>
        {category.map((elem) => (
          <div key={elem.id} className="flex gap-[50px]">
            <h1
              onClick={() => dispatch(GetCategoryById(elem.id))}
              className="text-lg cursor-pointer"
            >
              {elem.categoryName}
            </h1>
          </div>
        ))}

        <p className="text-lg font-semibold border-b pb-2 mt-6">Brands</p>
        <p
          className="cursor-pointer text-lg text-red-600"
          onClick={() => dispatch(GetProduct())}
        >
          All Brands
        </p>

        {brand.map((elem) => (
          <div
            onClick={() => dispatch(GetBrendById(elem.id))}
            key={elem.id}
            className="flex gap-2 items-center"
          >
            <button className="cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#000000"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-check-icon lucide-check"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </button>
            <h1 className="text-lg cursor-pointer">{elem.brandName}</h1>
          </div>
        ))}

        <section className="mt-6">
          <p className="text-gray-700 font-medium mb-1">Max: {max}</p>
          <input
            value={max}
            onChange={(e) => setmax(e.target.value)}
            type="range"
            min="1000"
            max="2000"
            step="1"
            className="w-[250px] h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-red-500"
          />
        </section>

        <section className="mt-4">
          <p className="text-gray-700 font-medium mb-1">Min: {min}</p>
          <input
            onInput={MaxPrice(idx)}
            value={min}
            onChange={(e) => setmin(e.target.value)}
            type="range"
            min="10"
            max="1000"
            step="1"
            className="w-[250px] h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-red-500"
          />
        </section>

        <section className="mt-6 space-y-4">
          <div className="flex gap-3">
            <div className="flex flex-col w-1/2">
              <label className="text-sm text-gray-500 mb-1">Min</label>
              <input
                type="number"
                value={min}
                onChange={(e) => {
                  setmin(e.target.value);
                  FilterBtn(e.target.value);
                }}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-red-400"
                min="0"
              />
            </div>
            <div className="flex flex-col w-1/2">
              <label className="text-sm text-gray-500 mb-1">Max</label>
              <input
                type="number"
                value={max}
                onChange={(e) => setmax(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-red-400"
                max="999999"
              />
            </div>
          </div>

          <button className="w-full border border-red-400 text-red-500 py-2 rounded-md font-medium transition">
            Apply
          </button>
        </section>
      </section>

      <section className="md:flex justify-center gap-[60px] mt-[100px] flex-wrap md:ml-[-150px] ml-[0px]">
        {products &&
          products.length > 0 &&
          products.map((elem) => (
            <section
              key={elem.id}
              className="group relative bg-card rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-[1.02] w-[350px] md:mb-0 mb-[50px] h-[380px]"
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
                  </Link>{" "}
                </section>

                <section className="absolute top-2 right-2 z-10">
                  <button
                    onClick={() => {
                      setidx(elem.id);
                      const favorites =
                        JSON.parse(localStorage.getItem("favorites")) || [];
                      const find = favorites.find((i) => i.id == elem.id);

                      if (find) {
                        alert("Your Product is alredy added in favorites ❤️");
                        return;
                      }
                      favorites.push(elem);
                      localStorage.setItem(
                        "favorites",
                        JSON.stringify(favorites)
                      );
                    }}
                    className="p-2 bg-white rounded-full shadow hover:bg-red-100 transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ff0000"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-heart-icon"
                    >
                      <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                    </svg>
                  </button>
                </section>

                <button
                  onClick={() => dispatch(PostCartSlice(elem.id))}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground py-2 px-4 rounded-md text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black cursor-pointer w-full"
                >
                  Add to Card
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
                </section>
              </section>
            </section>
          ))}
      </section>
    </div>
  );
};

export default Product;
