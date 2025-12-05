import React from "react";
import { FaMicrosoft, FaApple } from "react-icons/fa";
import { SiTesla } from "react-icons/si";

const PopularCompanies = () => {
  const companies = [
    {
      id: 1,
      title: "Poulina Group Holding.",
      location: "Route de La Marsa,BP 30 – 2098 Mutuelleville ,Tunis, Tunisie",
      openPositions: 10,
      icon: <FaMicrosoft />,
    },
    {
      id: 2,
      title: "Groupe Ben Ayed.",
      location: "4 Rue El Houdaïbia 1001 Tunis République - TUNIS",
      openPositions: 5,
      icon: <SiTesla />,
    },
    {
      id: 3,
      title: "Groupe Tunisie Telecom.",
      location: "Rue du Lac Turkana,Tunis 1053, Tunisie",
      openPositions: 20,
      icon: <FaApple />,
    },
  ];
  return (
    <div className="companies">
      <div className="container">
        <h3>TOP COMPANIES</h3>
        <div className="banner">
          {companies.map((element) => {
            return (
              <div className="card" key={element.id}>
                <div className="content">
                  <div className="icon">{element.icon}</div>
                  <div className="text">
                    <p>{element.title}</p>
                    <p>{element.location}</p>
                  </div>
                </div>
                <button>Open Positions {element.openPositions}</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PopularCompanies;
