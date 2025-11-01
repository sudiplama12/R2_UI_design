import React from "react";
import HeroText from "./HeroText"; // ✅ Make sure this path is correct
import Arrow from "./arrow"; // ✅ Make sure this path is correct
const LeftContent = () => {
  return (
    <div className="h-full w-1/4 flex flex-col justify-between p-1">
      <HeroText />
      <Arrow />
    </div>
  );
};

export default LeftContent;
