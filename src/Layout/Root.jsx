import { Outlet } from "react-router-dom";
import Header from "../Components/Header/Header";
import Sidebar from "../Components/Sidebar/Sidebar";

const Root = () => {
  return (
    <div className="">
      <Header></Header>
      <div className="flex gap-12 container mx-auto mt-8">
        <div>
          <Sidebar></Sidebar>
        </div>
        <div>
          {" "}
          <Outlet></Outlet>
        </div>
      </div>
    </div>
  );
};

export default Root;
