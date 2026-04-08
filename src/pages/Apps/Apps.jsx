import React from "react";
import useApp from "../../Hook/useApp";
import { HashLoader } from "react-spinners";
import AppsCard from "../../components/ui/AppsCard";

const Apps = () => {
  const { apps, loading } = useApp();

  return (
    <div className="max-w-300 mx-auto my-15">
      <div className="mb-8 text-center max-w-[50%] mx-auto">
        <h2 className="font-bold text-4xl">All Apps</h2>
        <p className="text-gray-600 mt-4">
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
          {apps.map((app) => (
            <AppsCard key={app.id} app={app}></AppsCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default Apps;
