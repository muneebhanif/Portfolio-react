"use client";
import React from "react";
import { Timeline } from "../components/Timeline";
import  Transp from "../img/tra.png";
import kaml from "../img/kaml.png";
import car from "../img/car.png";
import de from "../img/de.png";
import crime from "../img/crime.jpg";
export function TimelineDemo() {
  const data = [
    {
      title: "WordPress",
      content: (
        <div>
          <p className="mb-8 !text-[25px] font-normal text-neutral-800 dark:text-neutral-200">
            Built Ecommerce Sites On Wordpress Through Customization
          </p>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={Transp}
              alt="startup template"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <img
              src={kaml}
              alt="startup template"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <img
              src={car}
              alt="startup template"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <img
              src="https://assets.aceternity.com/templates/startup-4.webp"
              alt="startup template"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
          </div>
        </div>
      ),
    },
    {
      title: "Lamp Stack",
      content: (
        <div>
          <p className="mb-8 !text-[25px] font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Built Full-Stack Management Systems On PHP
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            <img src={de} alt="hero" className="h-20 w-full rounded-lg object-cover md:h-44 lg:h-60" />
            <img src={crime} alt="features" className="h-20 w-full rounded-lg object-cover md:h-44 lg:h-60" />
            
          </div>
        </div>
      ),
    },
    {
      title: "MERN Stack",
      content: (
        <div>
          <p className="mb-4 !text-[25px] font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            My MERN Stack journey Includes AI Integrations,Seemless UIs, and Scalable Backends
          </p>
          <ul className="mb-8  text-neutral-700 md:text-sm dark:text-neutral-300">
           
           
          </ul>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://assets.aceternity.com/pro/hero-sections.png" alt="hero" className="h-20 w-full rounded-lg object-cover md:h-44 lg:h-60" />
            <img src="https://assets.aceternity.com/features-section.png" alt="features" className="h-20 w-full rounded-lg object-cover md:h-44 lg:h-60" />
            
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} />
    </div>
  );
}
