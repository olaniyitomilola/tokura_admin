import React from 'react';
import { Outlet } from 'react-router-dom';
import '../App.css'; // Make sure your CSS file is imported
import {
  Mail,
  Instagram,
  Music2
} from "lucide-react";
const announcementText = `
  🎉 Free shipping on orders over $50! 
  🎁 New bundles just dropped! 
  👑 Premium wigs now in stock! 
  ✨ Follow us on Instagram @tokuraluxury
`;

const Body = () => {
    return (
       <div className="flex-1 removeScroll flex flex-col overflow-y-auto overflow-x-hidden">

  {/* Marquee */}
  <div className="bg-black text-white text-sm font-medium py-2 marquee-wrapper">
    <div className="marquee-inner">
      <span className="mx-4">{announcementText}</span>
      <span className="mx-4">{announcementText}</span>
    </div>
  </div>

  {/* Main Content */}
  <div className="">
    <Outlet />
  </div>

        </div>

    );
};

export default Body;
