import React from "react";
import { useParams } from "react-router";
import useApp from "../../Hook/useApp";
import { HashLoader } from "react-spinners";

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useApp();

  const expectedApp = apps.find((app) => String(app.id) === id);


  if (loading) {
    return (
      <div className="h-[60vh] flex justify-center items-center">
        <HashLoader color="#ad46ff" />
      </div>
    );
  }
  return (
    <div className="max-w-300 mx-auto">
      <div className="shadow p-6 space-y-2 text-center">
        <img src={expectedApp.image} className="h-50 w-50 mx-auto" alt="" />
        <h2 className="font-bold text-3xl">{expectedApp.title}</h2>
        <p>Developed by: {expectedApp.companyName}</p>

        <button className="btn bg-purple-500 text-white">Install Now</button>
      </div>
    </div>
  );
};

export default AppDetails;
