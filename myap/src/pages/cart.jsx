import React, { memo, useEffect, useState } from "react";
import { clear, dec, GetCartSlice, inc } from "@/recurses/CartSlice";
import { useDispatch, useSelector } from "react-redux";
import { baseApi } from "@/utils/token";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, loading } = useSelector((state) => state.cartsl);
  const dispatch = useDispatch();

  const [cnt, setcnt] = useState({});

  useEffect(() => {
    dispatch(GetCartSlice());
  }, [dispatch]);

  let TotalPrice = useSelector((state) => state.cartsl.TotalPrice);



  return (
    <section className="p-6">
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left py-3 px-4 font-medium text-gray-700">
                Product
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">
                Price
              </th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">
                Quantity
              </th>
              <th className="text-right py-3 px-4 font-medium text-gray-700">
                Subtotal
              </th>
              <th className="text-right">Clear</th>
            </tr>
          </thead>

          <tbody>
            {cart?.[0]?.productsInCart.map((elem) => {
              return (
                <tr
                  key={elem.id}
                  className="border-t border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-3 px-4 flex items-center gap-3">
                    <img
                      src={`${baseApi}/images/${elem?.product?.image}`}
                      className="w-14 h-14 object-cover rounded-lg border border-gray-200"
                      alt=""
                    />
                    <span className="font-medium text-gray-800">
                      {elem?.product?.productName}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-gray-700">
                    ${elem?.product?.price}
                  </td>

                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => dispatch(inc(elem.id))}
                        className="p-1 rounded-full hover:bg-gray-100 transition"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-gray-700"
                        >
                          <path d="m5 12 7-7 7 7" />
                          <path d="M12 19V5" />
                        </svg>
                      </button>
                      <span className="w-8 text-center font-semibold text-gray-800">
                        {elem.quantity}
                      </span>
                      <button
                        onClick={() => dispatch(dec(elem.id))}
                        className="p-1 rounded-full hover:bg-gray-100 transition"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-gray-700"
                        >
                          <path d="M12 5v14" />
                          <path d="m19 12-7 7-7-7" />
                        </svg>
                      </button>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    {elem?.product?.price * elem.quantity}
                  </td>

                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    <button
                      onClick={() => dispatch(clear(elem.id))}
                      className="cursor-pointer"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#ff0000"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="lucide lucide-circle-x-icon lucide-circle-x"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="m15 9-6 6" />
                        <path d="m9 9 6 6" />
                      </svg>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="mt-6 p-4 border border-gray-300 rounded-lg max-w-sm ml-auto ">
          <h3 className="font-semibold text-lg mb-2">Cart Total</h3>
          <div className="flex justify-between mb-1">
            <span>Subtotal:</span>
            <span>${TotalPrice}</span>
          </div>
          <div className="flex justify-between mb-3">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between font-bold text-xl">
            <span>Total:</span>
            <span>${TotalPrice}</span>
          </div>
          <Link to="/fakepage">
            <button className="cursor-pointer bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded md:ml-[90px] ml-[60px]">
              Procees to checkout
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default memo(Cart);
