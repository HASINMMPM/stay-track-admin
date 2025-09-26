import { useEffect, useState } from "react";
import { axiosApi } from "../utils/api";
import type { Owner, OwnerGetResponse } from "../types/owner.types.js";
import {ThreeDot } from "react-loading-indicators";

const Owners = () => {
  const [owners, setOwners] = useState<Owner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("Owners");
    fetchOwners();

  }, []);
  const fetchOwners = async () => {
    setLoading(true);
    const api = new axiosApi(); 
    api
      .get<OwnerGetResponse>("auth/get?role=owner")
      .then((res) => {
        setOwners(res.doc);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }
  const handleDelete = async (id: string) => {
    const api = new axiosApi();
    api.delete(`auth/delete/${id}`).then((res) => {
      console.log(res);
      fetchOwners();
    });
    console.log(id);
  }

  return (
    <div>
      <h1 className="text-2xl md:text-3xl lg:text-4xl text-primary-500 font-bold text-center my-12 dark:text-primary-100">
        Owners
      </h1>

      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-secondary-500 dark:bg-secondary-900">
          <tr>
            <th className="bg-teritory-50 border border-gray-300 px-4 py-2">Owner Name</th>
            <th className="bg-teritory-100 border border-gray-300 px-4 py-2">Owner Email</th>
            <th className="bg-teritory-50 border border-gray-300 px-4 py-2">Owner Phone</th>
            <th className="bg-teritory-50 border border-gray-300 px-4 py-2">Number of Properties</th>
            <th className="bg-teritory-100 border border-gray-300 px-4 py-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr className="">
              <td colSpan={5} className="text-center py-2">
              <ThreeDot variant="bounce" color="#006d77" size="medium" text="" textColor="" />
              </td>
            </tr>
          ) : owners.length > 0 ? (
            owners.map((owner: Owner) => (
              <tr
                key={owner._id || owner.email}
                className="even:bg-secondary-50 even:dark:bg-gray-800 odd:bg-white odd:dark:bg-gray-700/30"
              >
                <td className="bg-teritory-50 border border-gray-300 px-4 py-2">{owner.name}</td>
                <td className="bg-teritory-100 border border-gray-300 px-4 py-2">{owner.email}</td>
                <td className="bg-teritory-50 border border-gray-300 px-4 py-2">{owner.mobileNumber}</td>
                <td className="bg-teritory-50 border border-gray-300 px-4 py-2">
                  {/* Replace with correct property count field if available */}
                  {owner.role ?? "N/A"}
                </td>
                <td className="bg-teritory-50 border border-gray-300 px-4 py-2">
                  <button onClick={() => handleDelete(owner._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer transition-all duration-300">
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center">
                No owners found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Owners;
