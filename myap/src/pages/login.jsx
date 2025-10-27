import { Button } from "@/components/ui/button";
import { baseApi, SaveToken } from "@/utils/token";
import axios from "axios";
import { Eye } from "lucide-react";
import React, { useEffect, useState, memo } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  let [userName, setUserName] = useState("");
  let [password, setPassword] = useState("");
  let [eyeOpen, setEyeOpen] = useState("");

  async function Login(user) {
    try {
      const { data } = await axios.post(`${baseApi}/Account/login`, user);
      SaveToken(data.data);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }

  const handleSubmitLogin = (e) => {
    e.preventDefault();
    const newUser = {
      userName: e.target[0].value,
      password: e.target[1].value,
    };
    Login(newUser);
  };

  

  return (
    <section className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-center dark:text-black">Log In to Exclusive</h2>

      <form
        onSubmit={handleSubmitLogin}
        className="flex flex-col gap-[15px] "
        action=""
      >
        <label className="block mb-2 font-medium dark:text-[black] text-black">Username</label>
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-md dark:text-black"
          placeholder="Enter username"
        />


        <label className="block mb-2 font-medium dark:text-black">Password</label>
        <input
          type={eyeOpen ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-md dark:text-black"
          placeholder="Enter password"
        />
        <section className="relative">
          <span
          onClick={() => setEyeOpen(e => !e)}
            className="absolute md:left-90 left-77 -top-16"
          >
            <Eye className="cursor-pointer dark:text-black" />
          </span>
        </section>

        <Button className={"bg-[#DB4444]"} type="submit">Submit</Button>
      </form>
    </section>
  );
};

export default memo(Login);
