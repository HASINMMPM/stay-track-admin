import { fetchOwners } from "../features/ownerSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { ThreeDot } from "react-loading-indicators";
import type { RootState } from "../store/store";
import { fetchApprovedBuildings } from "../features/buildingSlice";
import { fetchResidents } from "../features/residentSlice";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { ownersList, ownersLoading } = useSelector(
    (state: RootState) => state.owners
  );
  const { buildingsList, buildingsLoading } = useSelector(
    (state: RootState) => state.building
  );
  const { residentsList, residentsLoading } = useSelector(
    (state: RootState) => state.residents
  );

  useEffect(() => {
    dispatch(fetchOwners() as any);
    dispatch(fetchApprovedBuildings() as any);
    dispatch(fetchResidents() as any);
  }, [dispatch]);
  return (
    <div className="min-h-screen">
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-10 lg:gap-16 lg:px-26">
        <div className=" rounded-lg p-4 shadow-md  lg:max-w-[80%] py-8 text-center bg-primary-500">
          <h2 className="text-2xl md:text-3xl font-bold">Total Properties</h2>
          <p className="text-white mt-6 md:text-4xl text-xl font-semibold ">
            {buildingsLoading ? <ThreeDot variant="bounce" color="#fff" size="small" text="" textColor="" /> : buildingsList.length}
          </p>
        </div>
        <div className=" rounded-lg p-4 shadow-md lg:max-w-[80%] py-8 text-center  bg-secondary-500">
          <h2 className="text-2xl md:text-3xl font-bold">Total Owners</h2>
          <p className="text-white mt-6 md:text-4xl text-xl font-semibold ">
            {ownersLoading ? <ThreeDot variant="bounce" color="#fff" size="small" text="" textColor="" /> : ownersList.length}
           
          </p>
        </div>
        <div className=" rounded-lg p-4 shadow-md lg:max-w-[80%] py-8 text-center  bg-tertiary-500">
          <h2 className="text-2xl md:text-3xl font-bold">Total Users</h2>
          <p className="text-white mt-6 md:text-4xl text-xl font-semibold ">
            {residentsLoading ? <ThreeDot variant="bounce" color="#fff" size="small" text="" textColor="" /> : residentsList.length}
          </p>
        </div>
      </div>
      <hr className="my-10 w-full border-tertiary-300 h-2" />
    </div>
  );
};

export default Dashboard;
