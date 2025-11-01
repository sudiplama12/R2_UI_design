import React from "react";

function RightCardContent({ intro, tag, idex }) {
  return (
   <div className="absolute top-0 left-0 h-full w-full p-4 flex flex-col justify-between bg-black/40 text-white rounded-2xl z-10">


      {/* Number circle */}
     <h1 className="bg-white rounded-full h-10 w-10 flex items-center justify-center font-semibold text-xl text-black shadow-md">
  {idex + 1}
       
      </h1>

      {/* Text and buttons */}
      <div>
        <p className="text-sm leading-normal mb-4">{intro}</p>
        <div className="flex items-center gap-3">
          <button className="bg-blue-600 hover:bg-blue-700 rounded-full px-4 py-1 text-white text-xs font-medium transition">
            {tag}
          </button>
          <button className="text-2xl hover:text-blue-400 transition">
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default RightCardContent;
