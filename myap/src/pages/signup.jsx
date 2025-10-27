import { Button } from "@/components/ui/button";
import { baseApi } from "@/utils/token";
import axios from "axios";
import React, { useState , memo } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  let [userName, setUserName] = useState("");
  let [phoneNumber, setPhoneNumber] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  async function signUp(user) {
    try {
      const { data } = await axios.post(`${baseApi}/Account/register`, user);
      return data.data;
    } catch (error) {
      console.log(error);
    }
  }

  const handleSubmitRegister = (e) => {
    e.preventDefault();
    const newUser = {
      userName: e.target[0].value,
      phoneNumber: e.target[1].value,
      email: e.target[2].value,
      password: e.target[3].value,
      confirmPassword: e.target[4].value,
    };
    signUp(newUser);
    navigate("/login");
  };

  return (
    <section className="flex justify-center items-center">
      <form
        onSubmit={handleSubmitRegister}
        className="flex flex-col gap-[5px] m-[20px] w-[400px]  p-[30px] md:mt-[100px]"
        action=""
      >
        <h2 className="text-2xl font-semibold mb-6 text-center dark:text-black">
          Create an Account
        </h2>
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-[3px]"
          placeholder="Enter username"
        />

        <input
          type="text"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-[3px]"
          placeholder="Enter phone number"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-[3px]"
          placeholder="Enter email"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-[3px]"
          placeholder="Enter password"
        />

        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full mb-6 px-4 py-2 border rounded-[3px]"
          placeholder="Confirm password"
        />

        <Button className={"bg-[#DB4444] rounded-[3px]"} type="submit">
          Submit
        </Button>
      </form>
    </section>
  );
};

export default memo(Signup);
