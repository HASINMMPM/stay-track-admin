import { properties } from "../../dummy"


const Properties = () => {
  return (
    <div > 
        <h1 className="text-2xl md:text-3xl lg:text-4xl text-primary-500 font-bold text-center my-12 dark:text-primary-100">Properties</h1>
        <table className="w-full border-collapse border border-gray-300">
  <thead>
    <tr>
      <th className="bg-teritory-50 border border-gray-300 px-4 py-2">Building Name</th>
      <th className="bg-teritory-100 border border-gray-300 px-4 py-2">Owner Name</th>
      <th className="bg-teritory-50 border border-gray-300 px-4 py-2">Owner Phone</th>
      <th className="bg-teritory-100 border border-gray-300 px-4 py-2">Building Address</th>
      <th className="bg-teritory-50 border border-gray-300 px-4 py-2">Building City</th>
      <th className="bg-teritory-100 border border-gray-300 px-4 py-2">Building State</th>
      <th className="bg-teritory-50 border border-gray-300 px-4 py-2">Building Zip</th>
      <th className="bg-teritory-100 border border-gray-300 px-4 py-2">Action</th>
    </tr>
  </thead>
  <tbody>
   {properties.map((property:any, index:number) => (
    <tr key={index}>
      <td className="bg-teritory-50 border border-gray-300 px-4 py-2">{property.buildingName}</td>
      <td className="bg-teritory-100 border border-gray-300 px-4 py-2">{property.ownerName}</td>
      <td className="bg-teritory-50 border border-gray-300 px-4 py-2">{property.ownerPhone}</td>
      <td className="bg-teritory-100 border border-gray-300 px-4 py-2">{property.buildingAddress}</td>
      <td className="bg-teritory-50 border border-gray-300 px-4 py-2">{property.buildingCity}</td>
      <td className="bg-teritory-100 border border-gray-300 px-4 py-2">{property.buildingState}</td>
      <td className="bg-teritory-50 border border-gray-300 px-4 py-2">{property.buildingZip}</td>
      <td className="bg-teritory-100 border border-gray-300 px-4 py-2">
        <button className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
      </td>
    </tr>
   ))}
  </tbody>
</table>

    </div>
  )
}

export default Properties