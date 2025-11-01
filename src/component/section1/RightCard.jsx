import React from "react";
import RightCardContent from "./RightCardContent";

function RightCard({ img, intro, tag, idex }) {
  return (
    <div className="shrink-0 h-80 w-80 bg-gray-800 rounded-3xl relative shadow-lg">
  <img className="relative h-full w-full object-cover rounded-2xl" src={img} alt="Card background" />
  <RightCardContent intro={intro} tag={tag} idex={idex-1} />


    </div>
  );
}

export default RightCard;
