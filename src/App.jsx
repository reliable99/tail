import React from "react";

const App = () => {
  return (
    <div className="@container border p-4">
      <div className="grid grid-cols-3 @max-md:grid-cols-1 gap-4">
        <div className="bg-blue-500 h-40"></div>
        <div className="bg-green-500 h-40"></div>
        <div className="bg-red-500 h-40"></div>
        {/* <div className="bg-yellow-500 h-40"></div> */}
      </div>

      <div className="min-h-screen flex items-center justify-center bg-gray-100 perspective-1000">
        <div className="bg-blue-500 h-96 w-96 flex items-center justify-center text-white text-4xl font-bold transform-style-3d hover:scale-150 hover:translate-z-20 transition-transform duration-300 ">3D scale</div>
      </div>
    </div>
    //  <div className="bg-deepblue container">
    // <h1 className="text-5xl font-bold text-white">
    //   This is Tailwind CSS
    // </h1>

    // <button className="bg-amber text-green-500 text-2xl font-bold border-4 mt-12 rounded px-6 py-4 animate-pulse">
    //   Click here!
    // </button>
    // <input type="text" placeholder="Enter your name" className='bg-white text-lg text-amber border-2 p-4 rounded ml-4 outline-0' />
    // </div>


    
  );
};

export default App;
