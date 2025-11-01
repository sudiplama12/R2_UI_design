import React from "react";
import Section1 from "./component/section1/section1";
import Section2 from "./component/section2/section2";

const App = () => {
const users = [
  
  {
    img: "https://plus.unsplash.com/premium_photo-1661503290626-323f78a47c09?auto=format&fit=crop&q=80&w=1972",
    intro: "Creative graphic designer with a passion for minimal and modern design aesthetics.",
    tag: "Graphic Designer",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1672691612717-954cdfaaa8c5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
    intro: "Frontend developer specializing in responsive web design and React applications.",
    tag: "Web Developer",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1661573394054-aacbe04819aa?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    intro: "Content writer creating engaging narratives and SEO-friendly blogs.",
    tag: "Content Writer",
  },
    {
    img: "https://plus.unsplash.com/premium_photo-1661515449711-ace459054f78?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    intro: "Project manager leading cross-functional teams to deliver high-impact results.",
    tag: "Project Manager",
  },
    {
    img: "https://plus.unsplash.com/premium_photo-1683134032872-c13c6e2f258a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    intro: "Software engineer crafting scalable solutions and efficient architectures.",
    tag: "Software Engineer",
  },
];

  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  );
};

export default App;
