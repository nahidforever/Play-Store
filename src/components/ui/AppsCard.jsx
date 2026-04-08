import React from "react";
import { FaDownload, FaStar } from "react-icons/fa";
import { Link } from "react-router";

const AppsCard = ({ app }) => {
  return (
    <Link to={`/apps/${app.id}`} className="card bg-base-100 shadow-sm">
      <figure className="">
        <img src={app.image} alt="Shoes" className="h-50 w-auto" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{app.title}</h2>
        <div className="flex items-center justify-between">
          <span className="bg-green-100 text-gray-500 flex items-center gap-2 py-2 px-3 font-semibold rounded-md">
            <FaDownload /> {app.downloads}
          </span>
          <span className="bg-orange-100 text-orange-500 flex items-center gap-2 py-2 px-3 font-semibold rounded-md">
            <FaStar />
            {app.ratingAvg}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default AppsCard;
