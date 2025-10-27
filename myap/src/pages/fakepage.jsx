import { clear, GetCartSlice } from "@/recurses/CartSlice";
import { baseApi } from "@/utils/token";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Fakepage = () => {
  const { cart, loading } = useSelector((state) => state.cartsl);
  const dispatch = useDispatch();
    let TotalPrice = useSelector((state) => state.cartsl.TotalPrice);
    
   const navigate = useNavigate()

    let [openmodal,setopenModal] = useState(false)
    
    function close() {
        setopenModal(false)
    }

    function alertt() {
        if (cart.length > 0) {
            alert("Покупка завершена. Жду подтверждения.");
            setopenModal(false) 
        }
        else {
           alert("Cart Is Empty");
           setopenModal(false);  
        }
    }

  useEffect(() => {
    dispatch(GetCartSlice());
  }, [dispatch]);

  return (
    <div className="p-6">
      <AlertDialog open={openmodal}>
        <AlertDialogTrigger asChild>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              account and remove your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={ ()=>setopenModal(false) }>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={ alertt }>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <p className="text-2xl font-semibold mb-6 md:ml-[140px]">
        Billing Details
      </p>

      <div className="flex flex-col md:flex-row gap-8 justify-around">
        <section className="w-full md:w-[480px] bg-white shadow-lg h-auto flex flex-col gap-4 p-6 rounded-lg">
          <input
            type="text"
            placeholder="First Name"
            className="p-2 rounded border border-gray-300"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="p-2 rounded border border-gray-300"
          />
          <input
            type="text"
            placeholder="Email"
            className="p-2 rounded border border-gray-300"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="p-2 rounded border border-gray-300"
          />
          <input
            type="text"
            placeholder="Address"
            className="p-2 rounded border border-gray-300"
          />
          <input
            type="text"
            placeholder="City"
            className="p-2 rounded border border-gray-300"
          />
          <input
            type="text"
            placeholder="Postal Code"
            className="p-2 rounded border border-gray-300"
          />

          <section className="flex items-center gap-2 mt-2">
            <input type="checkbox" className="h-4 w-4" />
            <p>Save this information for faster check-out next time</p>
          </section>
        </section>

        <section className="w-full md:w-[400px] bg-white shadow-lg p-6 rounded-lg flex flex-col gap-4">
          {cart?.[0]?.productsInCart?.length > 0 ? (
            cart[0].productsInCart.map((elem) => (
              <section
                key={elem.id}
                className="flex justify-between items-center gap-4"
              >
                <img
                  src={`${baseApi}/images/${elem?.product?.image}`}
                  className="w-14 h-14 object-cover rounded-lg border border-gray-200"
                  alt=""
                />
                <p className="font-medium">${elem?.product?.price}</p>
              </section>
            ))
          ) : (
            <p>No products in cart.</p>
          )}

          <div className="flex justify-between font-semibold">
            <span>Subtotal:</span>
            <span>${TotalPrice}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between font-bold text-xl">
            <span>Total:</span>
            <span>${TotalPrice}</span>
          </div>

          <div className="flex gap-4 mt-4">
            <input type="radio" />
            <input type="radio" />
          </div>

          <section className="h-[80px] w-full shadow-lg flex gap-4 mt-4">
            <input
              type="text"
              className="w-[50%] h-[45px] border border-black rounded-[5px]"
            />
            <input
              type="text"
              className="w-[50%] h-[45px] border border-red-500 rounded-[5px]"
            />
          </section>

                  <button onClick={() => {
                      setopenModal(true) 
                      dispatch(clear())
                  }} className="cursor-pointer bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded mt-4">
            Place Order
          </button>
        </section>
      </div>
    </div>
  );
};

export default Fakepage;
