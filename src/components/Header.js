import './head.css'
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className=" p-4 space-y-4">
      {/* Profile Card */}
      <div className=" w-30 bg-white shadow-md rounded-lg p-4 text-center relative">
        {/* Optional Banner */}
        <div className=" back w-full h-20 bg-blue-100 rounded-t-lg mb-4"></div>

        {/* Profile Image */}
        <Link to="/pro">
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=48&auto=format&fit=crop&crop=faces"
            alt="avatar"
            className="w-20 h-20 rounded-full border-4 border-white mx-auto -mt-10"
          />
        </Link>

        {/* Name */}
        <Link to="/pro">
          <h2 className="mt-2 text-xl font-bold cursor-pointer hover:text-blue-700">
            Sachin Rawat
          </h2>
        </Link>

        {/* Title */}
        <p className="text-gray-600 text-sm">
          Python & Django Developer | React | Web Development
        </p>
        <p className="text-gray-500 text-sm">
          Acropolis Institute of Technology and Research
        </p>
      </div>

      {/* Stats Card */}
      
      {/* Premium / Upgrade Card */}
      
    </div>
  );
}

export default Header;
