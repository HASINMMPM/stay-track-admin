import { useEffect } from "react";
import { axiosApi } from "../utils/api";
import type { Building } from "../types/building.types";
import { ThreeDot } from "react-loading-indicators";
import { useDispatch, useSelector } from "react-redux";
import { fetchApprovedBuildings } from "../features/buildingSlice";
import type { RootState } from "../store/store";

const Properties = () => {
  const dispatch = useDispatch();
  const { buildingsList, buildingsLoading, error } = useSelector(
    (state: RootState) => state.building
  );
  const handleDelete = async (id: string) => {
    const api = new axiosApi();
    const response = await api.delete(`/building/delete/${id}`);
    alert(response);
    dispatch(fetchApprovedBuildings() as any);
  };
  useEffect(() => {
    dispatch(fetchApprovedBuildings() as any);
  }, [dispatch]);
  
  if (error) return(
    <div className="flex justify-center items-center h-screen">
       <p className="text-red-500 text-center text-xl">Error: {error}</p>
    </div>
  )
  return (
    <div>
      <h1 className="text-2xl md:text-3xl lg:text-4xl text-primary-500 font-bold text-center my-12 dark:text-primary-100">
        Properties
      </h1>
      {buildingsLoading ? (
        <div className="w-full flex justify-center items-center">
          <ThreeDot
            variant="bounce"
            color="#006d77"
            size="medium"
            text=""
            textColor=""
          />
        </div>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className="bg-teritory-50 border border-gray-300 px-4 py-2">
                Building Name
              </th>
              <th className="bg-teritory-100 border border-gray-300 px-4 py-2">
                Owner Name
              </th>
              <th className="bg-teritory-50 border border-gray-300 px-4 py-2">
                Owner Phone
              </th>
              <th className="bg-teritory-50 border border-gray-300 px-4 py-2">
                Building City
              </th>
              <th className="bg-teritory-100 border border-gray-300 px-4 py-2">
                Building District
              </th>
              <th className="bg-teritory-50 border border-gray-300 px-4 py-2">
                Building Thaluk
              </th>
              <th className="bg-teritory-100 border border-gray-300 px-4 py-2">
                Building State
              </th>
              <th className="bg-teritory-100 border border-gray-300 px-4 py-2">
                Delete
              </th>
            </tr>
          </thead>
          <tbody>
            {buildingsList.map((property: Building, index: number) => (
              <tr
                key={index}
                className="even:bg-secondary-50 even:dark:bg-gray-800 odd:bg-white odd:dark:bg-gray-700/30"
              >
                <td className="bg-teritory-50 border border-gray-300 px-4 py-2">
                  {property.name}
                </td>
                <td className="bg-teritory-100 border border-gray-300 px-4 py-2">
                  {property.ownerId.name}
                </td>
                <td className="bg-teritory-50 border border-gray-300 px-4 py-2">
                  {property.ownerId.mobileNumber}
                </td>
                <td className="bg-teritory-100 border border-gray-300 px-4 py-2">
                  {property.local}
                </td>
                <td className="bg-teritory-50 border border-gray-300 px-4 py-2">
                  {property.city}
                </td>
                <td className="bg-teritory-100 border border-gray-300 px-4 py-2">
                  {property.thaluk}
                </td>
                <td className="bg-teritory-50 border border-gray-300 px-4 py-2">
                  {property.state}
                </td>
                <td className="bg-teritory-100 border border-gray-300 px-4 py-2">
                  <button
                    className=" cursor-pointer bg-red-500 text-white px-3 py-1 rounded"
                    onClick={() => handleDelete(property._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Properties;
