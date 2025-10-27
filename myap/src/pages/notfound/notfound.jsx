import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div>
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-[110px]">404 Not Found</h1>
        <p className="my-[20px]">
          Your visited page not found. You may go home page.
        </p>
        <Link to={"/"}>
          <button className="cursor-pointer w-[254px] h-[56px] rounded-2xl bg-[#DB4444] text-white font-bold">
            Back to home page
          </button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
