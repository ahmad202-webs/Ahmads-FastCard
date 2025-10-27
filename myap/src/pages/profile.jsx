import { GetByIdUser } from "@/recurses/BrandSlice";
import { baseApi, MyAxios, token } from "@/utils/token";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { EditUser } from "@/recurses/BrandSlice";
const Profile = () => {
  const data = useSelector((state) => state.brandsl.UserById);
console.log(data);


  const dispatch = useDispatch();

  function HandleSubmit(e) {
    e.preventDefault();
    let formdata = new FormData();
    formdata.append("FirstName", e.target["NameFirst"].value);
    formdata.append("LastName", e.target["lastName"].value);
    formdata.append("Email", e.target["email"].value);
    formdata.append("PhoneNumber", e.target["phonenumber"].value);
    formdata.append("Dob", e.target["adddob"].value);
    let file = e.target["addimage"].files[0];
    formdata.append("Image", file);
    dispatch(EditUser(formdata));
  }

  useEffect(() => {
    dispatch(GetByIdUser());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-600">Home</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">My Account</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="md:flex gap-8">
          <aside className="w-64 flex-shrink-0 md:text-start text-center md:ml-0 ml-[40px] md:mb-0 mb-[50px]">
            <nav className="space-y-6">
              <div>
                <h2 className="text-base font-semibold text-gray-900 mb-3">
                  Manage My Account
                </h2>
                <ul className="space-y-2">
                  <li>
                    <a className="text-sm text-red-500 hover:text-red-600">
                      My Profile
                    </a>
                  </li>
                  <li>
                    <a className="text-sm text-gray-600 hover:text-gray-900">
                      Address Book
                    </a>
                  </li>
                  <li>
                    <a className="text-sm text-gray-600 hover:text-gray-900">
                      My Payment Options
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-base font-semibold text-gray-900 mb-3">
                  My Orders
                </h2>
                <ul className="space-y-2">
                  <li>
                    <a className="text-sm text-gray-600 hover:text-gray-900">
                      My Returns
                    </a>
                  </li>
                  <li>
                    <a className="text-sm text-gray-600 hover:text-gray-900">
                      My Cancellations
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-base font-semibold text-gray-900">
                  My WishList
                </h2>
              </div>
            </nav>
          </aside>

          <main className="flex-1">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <form
                onSubmit={(e) => {
                  HandleSubmit(e);
                  alert("You Updated Your Profile ☼");
                }}
              >
                <div className="mb-8">
                    <div className="flex justify-between">
                        
                  <h1 className="text-xl font-semibold text-red-500 mb-6">
                    Profile
                  </h1>

                   <img className="w-[50px] h-[50px]" src={`${baseApi}/images/${data?.image}`} alt="" />
                    </div>
                                  
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">
                        First name
                      </label>
                      <input
                        type="text"
                        defaultValue={data?.firstName}
                        name="NameFirst"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-600 mb-2">
                        Last name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        defaultValue={data?.lastName}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">
                        Email address
                      </label>
                      <input
                        type="email"
                        name="email"
                        defaultValue={data?.email}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-600 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="number"
                        name="phonenumber"
                        defaultValue={data?.phoneNumber}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="bcreateAsyncThunklock text-sm text-gray-600 mb-2">
                        Image
                      </label>
                      <input
                        type="file"
                        name="addimage"
                        defaultValue={data?.image}
                        multiple
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">
                        Dob
                      </label>
                      <input
                        type="text"
                        name="adddob"
                        defaultValue={data?.dob}
                        multiple
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-base font-semibold text-gray-900 mb-6">
                    Password Changes
                  </h2>

                  <div className="mb-4">
                    <input
                      type="password"
                      name="currentPassword"
                      placeholder="Current password"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <input
                        type="password"
                        name="newPassword"
                        placeholder="New password"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none"
                      />
                    </div>

                    <div>
                      <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm new password"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-4">
                  <Link to="/">
                    <button
                      type="button"
                      className="cursor-pointer px-8 py-3 text-gray-700 hover:text-gray-900 font-medium"
                    >
                      Cancel
                    </button>
                  </Link>
                  <button
                    type="submit"
                    className="cursor-pointer px-8 py-3 bg-red-500 text-white rounded hover:bg-red-600 font-medium"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Profile;
