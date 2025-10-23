import React from "react";
import profileImg from "../images/hh.jpg";
import coverImg from "../images/home.png"; 
import { Link, useNavigate } from "react-router-dom";

function ProfileCard() {
  const navigate = useNavigate();

  return (
    <div className="fixed top-20 left-70 right-0 z-50 flex justify-center">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 relative">
        
        {/* Close button */}
        <button
          className="absolute top-0 left-0 text-gray-500 hover:text-gray-800 font-bold text-xl"
          onClick={() => navigate("/")}
        >
          ✕
        </button>

        {/* Cover Banner */}
        <div className="relative w-full h-24">
          <img
            src={coverImg}
            alt="cover"
            className="w-full h-full object-cover"
          />

          {/* Profile Image */}
          <img
            src={profileImg}
            alt="profile"
            className="w-24 h-24 rounded-full border-4 border-white absolute -bottom-12 left-1/2 transform -translate-x-1/2"
          />
        </div>

        {/* Info Section */}
        <div className="mt-16 p-4 text-center">
          <h2 className="text-xl font-bold">Sachin Rawat</h2>
          <p className="text-gray-600 text-sm mt-1">
            Full Stack Developer | React, Django, AI
          </p>
          <p className="text-gray-500 text-sm mt-1">India • Contact Info</p>

          {/* Followers & Connections */}
          <div className="flex justify-center gap-8 text-sm text-blue-700 mt-3 cursor-pointer">
            <p className="hover:underline">1500 Followers</p>
            <p className="hover:underline">900 Connections</p>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-3 mt-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 text-sm">
              Connect
            </button>
            <button className="border px-4 py-2 rounded-md hover:bg-gray-100 text-sm">
              Message
            </button>
          </div>

          {/* Footer Link */}
          <div className="mt-4 border-t pt-2">
            <Link to="/Pro2">
              <p className="text-blue-700 text-sm hover:underline cursor-pointer">
                View Profile
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
