import React from "react";
import useApp from "../../Hook/useApp";
import AppsCard from "../ui/AppsCard";
import { HashLoader } from "react-spinners";
import { Link } from "react-router";

const TrendingApps = () => {
  const { apps, loading } = useApp();



  return (
    <div className="max-w-300 mx-auto my-15">
      <div className="mb-8 text-center">
        <h2 className="font-bold text-4xl">Trending Apps</h2>
        <p className="text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque sunt
          corporis fugiat, laudantium commodi reiciendis laboriosam? Laboriosam
          dolorum quam officia.
        </p>
      </div>
      Total Apps: {apps.length}
      {loading ? (
        <div className="flex justify-center items-center">
          <HashLoader color="#ad46ff"></HashLoader>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-5">
          {apps.slice(0, 9).map((app) => (
            <AppsCard key={app.id} app={app}></AppsCard>
          ))}
        </div>
      )}
      <div className="text-center mt-6">
        <Link to={"/apps"}>
          <button className="btn bg-purple-500 text-white">View All</button>
        </Link>
      </div>
    </div>
  );
};

export default TrendingApps;
