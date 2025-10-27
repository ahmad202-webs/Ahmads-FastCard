import Star from "@/components/Star";
import { PostCartSlice } from "@/recurses/CartSlice";
import { baseApi } from "@/utils/token";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const Info = () => {
  const [infouser, setInfouser] = useState({ images: [] });
  const [cnt, setCnt] = useState(1);
  const { id } = useParams();

  const Has = useSelector((state) => state.cartsl.GetCartSlice);

  async function getId() {
    try {
      const { data } = await axios.get(
        `${baseApi}/Product/get-product-by-id?id=${id}`
      );
      setInfouser(data.data);
    } catch (
    error) {
      console.log(error);
    }
  }


  function INC() {
    setCnt(cnt + 1);
  }

  function DEC() {
    if (cnt > 1) setCnt(cnt - 1);
  }

  const dispatch = useDispatch();

  useEffect(() => {
    getId();
  }, [id]);

  return (
    <div className="bg-[#fafafa] py-10">
      <section className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 p-6 bg-white rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row gap-6 w-full md:w-1/2">
          <div className="flex md:flex-col gap-4 justify-center">
            {infouser.images.map((img, index) => (
              <section>
              <img
                key={index}
                src={`https://store-api.softclub.tj/images/${img.images}`}
                alt=""
                className="w-[90px] h-[90px] object-cover rounded-md cursor-pointer border "
                />
              <img
                key={index}
                src={`https://store-api.softclub.tj/images/${img.images}`}
                alt=""
                className="w-[90px] h-[90px] object-cover rounded-md cursor-pointer border "
                />
              <img
                key={index}
                src={`https://store-api.softclub.tj/images/${img.images}`}
                alt=""
                className="w-[90px] h-[90px] object-cover rounded-md cursor-pointer border "
                />
              <img
                key={index}
                src={`https://store-api.softclub.tj/images/${img.images}`}
                alt=""
                className="w-[90px] h-[90px] object-cover rounded-md cursor-pointer border "
                />
                </section>
            ))}
          </div>

          <div className="flex-1 flex justify-center items-center">
            <img
              src={`https://store-api.softclub.tj/images/${infouser.images[0]?.images}`}
              alt=""
              className="w-full md:w-[700px] h-[500px] object-contain rounded-lg"
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800">
              {infouser.productName}
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <Star />
              <span className="text-gray-500 text-sm">(150 Reviews)</span>
              <span className="text-green-600 font-medium text-sm ml-2">
                In Stock
              </span>
            </div>

            <p className="text-3xl font-semibold text-gray-900 mt-4">
              ${infouser.price}
            </p>
            <p className="text-gray-600 mt-3 border-b pb-3 leading-relaxed">
              {infouser.description}
            </p>

            <div className="mt-4">
              <p className="font-medium text-gray-700">Colours:</p>
              <div className="flex gap-3 mt-2">
                <button className="w-6 h-6 rounded-full bg-blue-500 border-2 border-gray-300 hover:border-blue-500 transition"></button>
                <button className="w-6 h-6 rounded-full bg-red-500 border-2 border-gray-300 hover:border-red-500 transition"></button>
              </div>
            </div>

            <div className="mt-6">
              <p className="font-medium text-gray-700 mb-2">Size:</p>
              <div className="flex gap-3">
                {["XS", "S", "M", "L", "XL"].map((size, index) => (
                  <button
                    key={index}
                    className="px-4 py-2 border border-gray-400 rounded-md hover:bg-red-500 hover:text-white transition font-medium"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center border rounded-md overflow-hidden">
                <button
                  onClick={DEC}
                  className="px-4 py-2 text-lg font-semibold hover:bg-gray-100"
                >
                  -
                </button>
                <p className="px-5 py-2 text-center text-lg font-medium">
                  {cnt}
                </p>
                <button
                  onClick={INC}
                  className="px-4 py-2 text-lg font-semibold hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              <button onClick={() => {
                dispatch(PostCartSlice(infouser.id)) 
              }} className="cursor-pointer bg-red-500 text-white px-8 py-3 rounded-md font-semibold hover:bg-red-600 transition">
                Buy Now
              </button>

              <button className="border border-gray-400 p-3 rounded-md hover:bg-gray-100 transition">
                ❤️
              </button>
            </div>

            <div className="mt-8 border-t pt-5 space-y-3 text-gray-600 text-sm">
              <div className="flex items-center justify-between border p-3 rounded-md">
                <p className="font-medium">🚚 Free Delivery</p>
                <span className="text-blue-500 underline cursor-pointer">
                  Enter your postal code for Delivery Availability
                </span>
              </div>

              <div className="flex items-center justify-between border p-3 rounded-md">
                <p className="font-medium">↩️ Return Delivery</p>
                <span>
                  Free 30 Days Delivery Returns.{" "}
                  <span className="text-blue-500 underline cursor-pointer">
                    Details
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Info;
