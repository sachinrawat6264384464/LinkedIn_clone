
import "./home.css";
import { posts } from "./posts";
import { FiBookmark } from 'react-icons/fi';
import { FaUsers } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { AiOutlineCalendar } from 'react-icons/ai';
import { Link } from "react-router-dom";
import { useState } from "react";
function Home() {
 const menuItems = [
    { icon: <FiBookmark size={24} />, label: "Saved items" },
    { icon: <FaUsers size={24} />, label: "Groups" },
    { icon: <MdEmail size={24} />, label: "Newsletters" },
    { icon: <AiOutlineCalendar size={24} />, label: "Events" },
  ];
   const [count, setCount] = useState(0);
  return (
  <>
    <div className='home'>
    
      <div className='box'>
      <div className="profile1 h-25 bg-white shadow-md rounded-lg p-3 text-center">
      <div className="back w-full"></div>
     
      <Link to="/pro">
<img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=48&auto=format&fit=crop&crop=faces"
    alt="avatar"
    className="w-20 h-20 rounded-full border border-white-800 z-3 p-fixed"
  /></Link> 
   <Link to="/pro"> <h2  className=" cursor-pointer flex justify-left font-bold  text-xl">Sachin Rawat</h2>
   </Link><p>python & Django Developer || React || Web Development</p>
   <p>Acropolis Institude of technology and research</p>
      
      </div>
     
      
      <div className="profile1 mt-4 h-screan bg-white shadow-md rounded-lg p-3 text-center">
      <div className="flex justify-between font-bold">
      <h2  className=" hover:text-blue-800 hover:border-b-2 hover:border-gray-300 cursor-pointer  ">Profile-view </h2> 
      <span className="text-blue-800 font-bold ">11</span></div>
      <div className="flex justify-between font-bold ">
      <h2 className=" hover:text-blue-800 hover:border-b-2 hover:border-gray-300 cursor-pointer  ">post impressions </h2>
      <span className="text-blue-800 font-bold " >202</span></div>
      
      </div>
      <div className="profile1 mt-4 h-screan bg-white shadow-md rounded-lg p-3 text-center">
      <div className="justify-left font-bold">
      <p  className=" text-sm  ">grow your careeror business with premium </p> 
      <span> try 0</span></div>
      
      
      </div>
      <div className="  profile1  mt-4 h-screan bg-white shadow-md rounded-lg p-3 text-center">
      
      <div  style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {menuItems.map((item, idx) => (
        <div className=" cursor-pointer  flex justify-left  hover:text-blue-800 hover:border-b-2 hover:border-gray-300 " key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
          {item.icon}
          <span>{item.label}</span>
        </div>
      ))}
    </div>
      </div>
      
      
      
      </div>
      <div className='box2'>
      <div className=" box6 w-full flex-wrap items-center gap-4 p-4 border rounded-lg shadow" >
  <img
    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=48&auto=format&fit=crop&crop=faces"
    alt="avatar"
    className="w-10 h-10 rounded-full"
  />
  <textarea
    className=" w-4/5 p-2 border rounded-lg resize-none focus:outline-none"
    placeholder="Add Post"
    rows="3"
  ></textarea>
   <div className="border-t border-gray-300 flex items-center justify-around gap-2 p-2">

        <button id="like-btn" className="action-btn flex-1 justify-center px-2 py-2 rounded-md hover:bg-gray-50" aria-pressed="false">
          
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
               strokeWidth={1.8} stroke="currentColor" className="w-6 h-6 text-green-500">
                <path strokeLinecap="round" strokeLinejoin="round"
             d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M4 6h9a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z" />
          </svg>
          <span>Video</span>
        </button>

        <button id="comment-btn" className="action-btn flex-1 justify-center px-2 py-2 rounded-md hover:bg-gray-50">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
  strokeWidth={1.8} stroke="currentColor" className="w-6 h-6 text-blue-500">
  <path strokeLinecap="round" strokeLinejoin="round"
    d="M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm3 3l3 3 2-2 4 4 3-3" />
</svg>

          <span>Photo</span>
        </button>

        <button className="action-btn flex-1 justify-center px-2 py-2 rounded-md hover:bg-gray-50">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
  strokeWidth={1.8} stroke="currentColor" className="w-6 h-6 text-yellow-500">
  <path strokeLinecap="round" strokeLinejoin="round"
    d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4 12.5-12.5z" />
</svg>

          <span>write article</span>
        </button>
      </div>
</div>
      {posts.map((post, index) => (
    <div className="boxw" >
    <header className="p-6 flex gap-4">
        <img src={post.profile_pic} alt="avatar" class="avatar w-20 h-20 rounded-full"></img>

        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-gray-900">{post.name}</div>
              <div className="text-xs text-gray-500">{post.info}</div>
            </div>
            <div className="text-xs text-gray-400">• 2h</div>
          </div>

          <div className="mt-3 text-gray-800 text-sm leading-relaxed">
            {post.about_post}
          </div>

          
          <div className="mt-3 flex flex-wrap gap-2">
            <span className=" bg-gray-200 rounded-full px-2" py-1>#javascript</span>
            <span className=" bg-gray-200 px-2  rounded-full">#react</span>
            <span className=" bg-gray-200 px-2  rounded-full ">#frontend</span>
          </div>
        </div>
      </header>
      <div className="w-full bg-gray-100">
        <img src={post.img_post} className="w-6 h-6 rounded-full border-2 border-white" alt="">
            </img>
      </div>
      <div class="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="flex -space-x-1">
          
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=48&auto=format&fit=crop&crop=faces" className="w-6 h-6 rounded-full border-2 border-white" alt="">
            </img><img src="https://images.unsplash.com/photo-1545996124-1b3b1aa3b6d8?q=80&w=48&auto=format&fit=crop&crop=faces" className="w-6 h-6 rounded-full border-2 border-white" alt="">
          </img></div>
          <div id="like-count" className="text-sm text-gray-600">{post.likes + count}</div>
        </div>

        <div id="comment-count" className="text-sm text-gray-600">{post.comment}</div>
      </div>
      <div className="px-2 py-2 border-t border-gray-100 flex gap-1 md:gap-3 justify-between">
        <button onClick={() => setCount(count + 1)} id="like-btn" className="action-btn flex-1 justify-center px-2 py-2 rounded-md hover:bg-gray-50" aria-pressed="false">
          
          <svg id="like-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-gray-600">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M5 15l7-7 7 7" />
          </svg>
          <span>Like</span>
        </button>

        <button id="comment-btn" className="action-btn flex-1 justify-center px-2 py-2 rounded-md hover:bg-gray-50">
          <svg xmlns="http://www.w3.org/2000/svg" className="text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.34 9.34 0 01-4-.85L3 20l1.18-2.82A7.67 7.67 0 012 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
          </svg>
          <span>Comment</span>
        </button>

        <button className="action-btn flex-1 justify-center px-2 py-2 rounded-md hover:bg-gray-50">
          <svg xmlns="http://www.w3.org/2000/svg" className="text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 6l-4-3-4 3" />
          </svg>
          <span>Share</span>
        </button>
      </div>
      <div class="mt-3 flex gap-3 items-start">
          <img src={post.profile_pic} class="w-10 h-10 rounded-full object-cover" alt="">
          </img><div class="flex-1">
            <textarea id="comment-input" rows="1"
              class="w-full resize-none rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
              placeholder="Add a comment..."></textarea>
            <div className="mt-2 flex items-center justify-between">
              <div class="flex gap-2 items-center text-sm text-gray-500">
                <button id="post-comment" className="px-3 py-1 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700">Post</button>
                <button id="attach-btn" className="px-2 py-1 rounded-md hover:bg-gray-100 text-gray-600">Attach</button>
              </div>
              <div className="text-xs text-gray-400">Press Enter to post (Shift+Enter for new line)</div>
            </div>
          </div>
        </div>
      
      
      
    </div>))}
      </div>
      <div className="hidden lg:block w-80 space-y-4 ml-4">
      {/* Suggested People */}
      <div className="bg-white shadow-md rounded-lg p-4">
        <h2 className="font-bold mb-2">People You May Know</h2>
        <ul className="space-y-2">
          <li className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="user"
                className="w-10 h-10 rounded-full"
              />
              <span>John Doe</span>
            </div>
            <button className="text-blue-600 text-sm font-bold hover:underline">
              Connect
            </button>
          </li>
          <li className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="user"
                className="w-10 h-10 rounded-full"
              />
              <span>Jane Smith</span>
            </div>
            <button className="text-blue-600 text-sm font-bold hover:underline">
              Connect
            </button>
          </li>
             <li className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="user"
                className="w-10 h-10 rounded-full"
              />
              <span>Jane Smith</span>
            </div>
            <button className="text-blue-600 text-sm font-bold hover:underline">
              Connect
            </button>
          </li>
             <li className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="user"
                className="w-10 h-10 rounded-full"
              />
              <span>Jane Smith</span>
            </div>
            <button className="text-blue-600 text-sm font-bold hover:underline">
              Connect
            </button>
          </li>
             <li className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="user"
                className="w-10 h-10 rounded-full"
              />
              <span>Jane Smith</span>
            </div>
            <button className="text-blue-600 text-sm font-bold hover:underline">
              Connect
            </button>
          </li>
        </ul>
      </div>

      {/* Trending News */}
      <div className="bg-white shadow-md rounded-lg p-4">
        <h2 className="font-bold mb-2">Trending News</h2>
        <ul className="space-y-1 text-sm text-gray-600">
          <li className="hover:text-blue-700 hover:underline cursor-pointer">
            React 18 Released
          </li>
          <li className="hover:text-blue-700 hover:underline cursor-pointer">
            AI in 2025: Future Trends
          </li>
          <li className="hover:text-blue-700 hover:underline cursor-pointer">
            Django Tips & Tricks
          </li>
        </ul>
      </div>
    </div>

    </div></>
  )
}

export default Home
