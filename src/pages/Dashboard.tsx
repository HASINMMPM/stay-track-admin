const Dashboard = () => {
  return (
    <div className="min-h-screen">
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-10 lg:gap-16 lg:px-26">
        <div className=" rounded-lg p-4 shadow-md  lg:max-w-[80%] py-8 text-center bg-primary-500">
          <h2 className="text-2xl md:text-3xl font-bold">Total Properties</h2>
          <p className="text-white mt-6 md:text-4xl text-xl font-semibold ">
            10
          </p>
        </div>
        <div className=" rounded-lg p-4 shadow-md lg:max-w-[80%] py-8 text-center  bg-secondary-500">
          <h2 className="text-2xl md:text-3xl font-bold">Total Owners</h2>
          <p className="text-white mt-6 md:text-4xl text-xl font-semibold ">
            10
          </p>
        </div>
        <div className=" rounded-lg p-4 shadow-md lg:max-w-[80%] py-8 text-center  bg-tertiary-500">
          <h2 className="text-2xl md:text-3xl font-bold">Total Users</h2>
          <p className="text-white mt-6 md:text-4xl text-xl font-semibold ">
            10
          </p>
        </div>
      </div>
      <hr className="my-10 w-full border-tertiary-300 h-2" />
    </div>
  );
};

export default Dashboard;
