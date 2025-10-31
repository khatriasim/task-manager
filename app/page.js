"use client";
import Image from "next/image";
import { useState } from "react";
import AllTasks from "@/components/AllTasks";
import Completed from "@/components/Completed";
import Important from "@/components/Important";
import DoitNow from "@/components/DoitNow";
import Add from "@/components/Add";


export default function Home() {
  const renderContent = () => {
    switch (activeView) {
      case "allTasks":
        return <AllTasks />;
      case "important":
        return <Important />;
      case "completed":
        return <Completed />;
      case "doItNow":
        return <DoitNow />;
        case "date":
        return<Add/>
      default:
        return <AllTasks />;
    }
  };

  const [activeView, setactiveView] = useState("allTasks");
  const [isSidebarOpen, setisSidebarOpen] = useState(false);

  const [title, settitle] = useState()
  const [description, setdescription] = useState()
  const [date, setdate] = useState()



  return (
    <div className="flex gap-4 p-6 min-h-screen relative">
      <div
        className={`
          flex flex-col leftBox bg-slate-400 p-2 rounded-2xl justify-center
          fixed lg:static lg:w-[15%] w-64 z-40
          transition-transform duration-300 ease-in-out
          ${isSidebarOpen 
            ? "translate-x-0 top-6 left-6 bottom-6 h-[calc(100vh-3rem)]" 
            : "-translate-x-full top-0 left-0 h-screen"
          }
          lg:translate-x-0 lg:top-0 lg:left-0 lg:h-auto lg:bottom-auto
        `}
      >
        <div className="poofile ml-4 mt-12  bg-white rounded-full  w-20 h-20"></div>
        <h3 className="ml-4 mt-4 font-bold">@asim khatri</h3>

        <div className="dashboard text-white  mt-16">
          <button onClick={() => setactiveView("allTasks")}>
            <div className="group flex items-center gap-2 w-full p-2 rounded cursor-pointer">
              <lord-icon
                src="https://cdn.lordicon.com/dznelzdk.json"
                trigger="hover"
                state="morph-roll-to-back"
                target=".group"
              ></lord-icon>
              <span>All Tasks</span>
            </div>
          </button>
          <button onClick={() => setactiveView("important")}>
            <div className="group flex items-center gap-2 w-full p-2 rounded cursor-pointer">
              <img src="important.svg" alt="" />
              <span>Important!</span>
            </div>
          </button>
          <button onClick={() => setactiveView("completed")}>
            <div className="group flex items-center gap-2 w-full p-2 rounded cursor-pointer">
              <img src="done.svg" alt="" />
              <span>Completed</span>
            </div>
          </button>
          <button onClick={() => setactiveView("doItNow")}>
            <div className="group flex items-center gap-2 w-full p-2 rounded cursor-pointer">
              <img src="Do.svg" alt="" />
              <span>Do it now</span>
            </div>
          </button>
        </div>
        <button className="mt-auto p-4 cursor-pointer">
          <div className="flex gap-2">
            <img src="logout.svg" alt="" /> <span>logOut</span>
          </div>
        </button>
      </div>
      {isSidebarOpen && (
        <div
          onClick={() => setisSidebarOpen(false)}
          className="lg:hidden fixed inset-0 backdrop-blur-sm bg-black/30 z-30"
        ></div>
      )}
      <div className="rightbox bg-slate-400 p-4 w-full lg:w-[85%] rounded-2xl lg:ml-0">
        <button
          onClick={() => setisSidebarOpen(!isSidebarOpen)}
          className="lg:hidden top-4 left-4 "
        >
          <img src="menu.svg" alt="" />
        </button>
        {renderContent()}
      </div>
    </div>
  );
}
