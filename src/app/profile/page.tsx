'use client';
import Images from "@/constants/Images";
import Image from "next/image";
import { useState } from "react";

function Profile() {
  const [username, setUsername] = useState("sameemjutt");
  const [email, setEmail] = useState("sameemjutt@gmail.com");
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [originalData, setOriginalData] = useState({
    username: "sameemjutt",
    email: "sameemjutt@gmail.com",
  });

  const handleDiscard = () => {
    setUsername(originalData.username);
    setEmail(originalData.email);
    setPassword("");
    setConfirmPassword("");
    setOldPassword("");
    setShowPasswordFields(false);
  };

  const handleUpdate = () => {
    setOriginalData({ username, email });
    setOldPassword("");
    setPassword("");
    setConfirmPassword("");
    setShowPasswordFields(false);
    alert("Profile updated successfully!");
  };

  const isTextChanged =
    username !== originalData.username || email !== originalData.email;

  return (
    <div className="min-h-screen font-poppins text-black bg-gradient-top-right mb-16 lg:mb-0">
      <div className="max-w-screen-xl mx-auto pt-28 p-4">
        <div className="max-w-screen-md w-full mx-auto">
          <p className="text-3xl font-bold text-center">Profile</p>
        </div> 

        <div className="lg:w-1/2 w-full flex duration-200 transition-all flex-col space-y-4 border-2 mt-14 p-8 lg:px-24 items-center rounded-3xl mx-auto">
          <div
            className={`w-full flex flex-col space-y-4 items-center transition-all duration-300 ${
              showPasswordFields ? "blur-sm pointer-events-none" : ""
            }`}
          >
            <Image
              src={Images.avatarcover}
              alt={"profile"}
              width={10}
              height={10}
              className="w-24 rounded-full object-contain"
            />

            <div className="flex-col items-center w-full space-y-4">
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your username"
                />
              </div>

              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                />
              </div>
            </div>
          </div>

          {!showPasswordFields && (
            <p
              onClick={() => setShowPasswordFields(true)}
              className="text-black cursor-pointer text-center hover:underline transition duration-200"
            >
              Change Password
            </p>
          )}

          {showPasswordFields && (
            <>
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Old Password
                </label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter old password"
                />
              </div>
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter new password"
                />
              </div>

              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Confirm new password"
                />
              </div>
            </>
          )}

          <div className="flex flex-col space-y-2 justify-between w-full pt-16">
            <button
              onClick={handleDiscard}
              disabled={!isTextChanged}
              className={`px-4 py-2 rounded-full text-black bg-white border-2 border-gray-300 transition ${
                isTextChanged
                  ? "bg-gray-100 hover:bg-gray-200"
                  : "bg-gray-300 text-gray-200 cursor-not-allowed"
              }`}
            >
              Discard
            </button>
            <button
              onClick={handleUpdate}
              className="px-4 py-2 bg-custom-blue rounded-full text-white hover:bg-opacity-80 transition"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
