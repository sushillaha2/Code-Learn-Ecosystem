// import React from "react";
import { Link } from "react-router-dom";
import React from "react";
import Stars from "../components/Stars/Stars";
import Typewriter from "typewriter-effect";
import ParticlesComponent from "../components/ParticlesComponent";
import '../components/ParticlesComponent.css'

export default function GetstartedPage() {
  return (
    <>
      <div className="w-[100vw] h-[100vh]">
        <ParticlesComponent id='particles' />
        <div className="flex flex-col items-center h-[90vh] justify-center">
          <p className="text-8xl font-bold font-halloween text-white">
            Code & Learn Ecosystem
          </p>
          <div className="text-white font-halloween text-2xl">
            <Typewriter
              options={{
                strings: "A collaborative ecosystem",
                autoStart: true,
                loop: true
              }}
            />
          </div>
          {/* <p className="text-3xl font-halloween text-white">
            A collaborative code-editor
          </p> */}
          <Link to="/auth">
            <button className="group relative font-semibold text-lg text-white px-8 py-3 border-b-2 border-transparent hover:border-white transition-all duration-300">
              Get Started
              <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[2px] bg-white transition-all duration-300"></span>
            </button>



          </Link>
        </div>
      </div>
    </>
  );
}
