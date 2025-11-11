"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import AllTasks from "@/components/AllTasks";
import Completed from "@/components/Completed";
import Important from "@/components/Important";
import DoitNow from "@/components/DoitNow";
import Add from "@/components/Add";
import { ToastContainer, toast } from "react-toastify";
import { useSession, signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [showAdd, setshowAdd] = useState(false);
  const [editTask, seteditTask] = useState(null);
  const [tasks, settasks] = useState([]);

  const { data: session } = useSession();

  useEffect(() => {
    let storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      try {
        const parseTasks = JSON.parse(storedTasks);
        if (Array.isArray(parseTasks)) {
          settasks(parseTasks);
        } else {
          settasks([]);
        }
      } catch (error) {
        settasks([]);
      }
    }
  }, []);

  const handleAddTask = (newTask) => {
    settasks([...tasks, newTask]);
    localStorage.setItem("tasks", JSON.stringify([...tasks, newTask]));
    setshowAdd(false);
    toast("✔ New Task Added!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  };

  const handleEdit = (taskId) => {
    const taskTOedit = tasks.find((task) => task.id === taskId);
    seteditTask(taskTOedit);
  };

  const handleEditTask = (updatedTask) => {
    const updatedTasks = tasks.map((task) =>
      task.id === updatedTask.id ? updatedTask : task
    );
    settasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    seteditTask(null);
    toast("✔ Task edited!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  };

  const handleStatus = (status) => {
    if (status === "pending") return "bg-yellow-500";
    if (status === "completed") return "bg-green-600";
    if (status === "important") return "bg-red-600";
    if (status === "do it now") return "bg-orange-500";
  };
  const handleDelete = (taskid) => {
    const confirm = window.confirm("Are you sure about it!");
    if (confirm) {
      const deleteTask = tasks.filter((deleted) => deleted.id !== taskid);
      settasks(deleteTask);
      localStorage.setItem("tasks", JSON.stringify(deleteTask));
      toast("✔ Task deleted!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else {
      toast("✖️Task cancelled!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  };

  const renderContent = () => {
    switch (activeView) {
      case "allTasks":
        return (
          <AllTasks
            tasks={tasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
            handleStatus={handleStatus}
            onAddClick={() => setshowAdd(true)}
          />
        );
      case "important":
        return (
          <Important
            tasks={tasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
            handleStatus={handleStatus}
            handleEdit={handleEditTask}
          />
        );
      case "completed":
        return (
          <Completed
            tasks={tasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
            handleStatus={handleStatus}
          />
        );
      case "doItNow":
        return (
          <DoitNow
            tasks={tasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
            handleStatus={handleStatus}
          />
        );

      default:
        return (
          <AllTasks
            tasks={tasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
            handleStatus={handleStatus}
            onAddClick={() => setshowAdd(true)}
          />
        );
    }
  };

  const [activeView, setactiveView] = useState("allTasks");
  const [isSidebarOpen, setisSidebarOpen] = useState(false);

  return (
    <div className="flex gap-4 p-6 min-h-screen relative">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <div
        className={`
          flex flex-col leftBox bg-slate-400 p-2 rounded-2xl justify-center
          fixed lg:static lg:w-[15%] w-64 z-40
          transition-transform duration-300 ease-in-out
          ${
            isSidebarOpen
              ? "translate-x-0 top-6 left-6 bottom-6 h-[calc(100vh-3rem)]"
              : "-translate-x-full top-0 left-0 h-screen"
          }
          lg:translate-x-0 lg:top-0 lg:left-0 lg:h-auto lg:bottom-auto
        `}
      >
<div className="profile mt-12 bg-white rounded-full w-20 h-20 overflow-hidden">
  {session?.user?.image ? (
    <img 
      src={session.user.image} 
      alt="User avatar" 
      className="w-full h-full object-cover"
    />
  ) : (
    <div className="w-full h-full flex items-center justify-center bg-gray-300">
      <span className="text-gray-600 font-semibold">
        {session?.user?.name?.charAt(0) || 'U'}
      </span>
    </div>
  )}
</div>
        <h3 className=" mt-4 font-bold">{session?.user?.name ? session.user.name : "@user"}</h3>

        <div className="dashboard text-white flex flex-col mt-16">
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

          <button onClick={() => setactiveView("doItNow")}>
            <div className="group flex items-center gap-2 w-full p-2 rounded cursor-pointer">
              <img src="Do.svg" alt="" />
              <span>Do it now</span>
            </div>
          </button>
          <button onClick={() => setactiveView("completed")}>
            <div className="group flex items-center gap-2 w-full p-2 rounded cursor-pointer">
              <img src="done.svg" alt="" />
              <span>Completed</span>
            </div>
          </button>
        </div>
        <button
          onClick={() => (session ? signOut() : router.push("/login"))}
          className="mt-auto p-4 cursor-pointer"
        >
          <div className="flex gap-2">
            <img src={session ? "/logout.svg" : "/login.svg"} alt="" />{" "}
            <span>{session ? "Log Out" : "Log In"}</span>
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
      {(showAdd || editTask) && (
        <Add
          onClose={() => {
            setshowAdd(false);
            seteditTask(null);
          }}
          onSave={editTask ? handleEditTask : handleAddTask}
          filledit={editTask}
        />
      )}
    </div>
  );
}
