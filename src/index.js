import React from "react";
import ReactDOM from "react-dom/client";
import './index.css';

const skills = [
  {
    skill: "HTML+CSS",
    level: "advanced",
    color: "#2662EA"
  },
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#EFD81D"
  },
  {
    skill: "Web Design",
    level: "advanced",
    color: "#C3DCAF"
  },
  {
    skill: "Git and GitHub",
    level: "intermediate",
    color: "#E84F33"
  },
  {
    skill: "React",
    level: "advanced",
    color: "#60DAFB"
  },
  {
    skill: "Svelte",
    level: "beginner",
    color: "#FF3B00"
  }
];

 function App(){
  return(
      <div className="card">
    <Avatar />
     <div className="data">
      <Intro />
      </div>
      <div>
        <Skill_List />
      </div>
      <div>
        <Skill />
      </div>
      
          
          </div>
  
  );
 }
 function Avatar() {
  return (
    <div className="img-box">
  <img className="avatar" src="sidiki.jpg" alt="Mudassir Siddiqui" />
  </div> );
}
 function Intro(){
  return(
    <div>
      <h2>Mudassir Siddiqui</h2>

      <p>Full-stack web developer and teacher at Udemy. When not coding or
        preparing a course, I like to play board games, to cook (and eat), or to
        just enjoy the Portuguese sun at the beach.</p>
    </div>
  )


 }
 function Skill_List(){
  return(
  <div className="skill-list">
    {/* <Skill skill="React" color="blue" /> */}

    {skills.map((skill)=>(
      <Skill skill ={skill.skill} color ={skill.color} level ={skill.level} />
    ))}
     {/* <Skill skill="Javascript" color="orange" />
      <Skill skill="HTML + CSS" color="red" />
       <Skill skill="Express Js" color="yellow" />
        <Skill skill="Node js" color="orangered" />
         <Skill skill="Mongo DB" color="gray" /> */}

  </div>
  );

 }
 function Skill({skill,color,level}){
  return (
    <div className="skill" style ={{ backgroundColor : color}}>
    <span> {skill}</span>
    <span>
      {level === "beginner" && "👶"}
      {level === "intermediate" && "👍"}
      {level === "advanced" && "💪"}
    </span>
    </div>
  )
 

 }




const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<React.StrictMode><App /></React.StrictMode>);
