import Star from "@/components/Star";
import { PostCartSlice } from "@/recurses/CartSlice";
import { Eye } from "lucide-react";
import React, { memo, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

const Liked = () => {

  let [getproduct, setgetproduct] = useState([]);

  let dispatch = useDispatch()

  function DeleteUser(id) {
    setgetproduct(getproduct = getproduct.filter((e) => e.id != id));
  }

  useEffect(() => {
    let like = JSON.parse(localStorage.getItem("favorites")) || [];
    setgetproduct(like)
  },[])

  return (
    <section>
      <section className="md:flex justify-center gap-[35px] flex-wrap mt-[100px] md:ml-0 ml-[20px]">
        {getproduct.map((elem) => {
          return (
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
                    onClick={() => DeleteUser(elem.id)}
                    className="cursor-pointer p-2 bg-white rounded-full shadow hover:bg-white transition"
                  >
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
                      class="lucide lucide-trash-icon lucide-trash"
                    >
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                      <path d="M3 6h18" />
                      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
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
          );
        })}
      </section>
    </section>
  );
};

export default memo(Liked);
