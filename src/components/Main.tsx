import React from "react";
import Preface from "./Preface";
import MediaCard from "./MediaCard";
import OverViewCard from "./OverViewCard";
import { socialStats, overviewStats } from "../data";

const Main = () => {
  return (
    <section
      className="text-gray-400 bg-gray-900 body-font min-h-[90svh] dark:bg-gray-950 dark:text-gray-300"
      data-testid="main-section"
    >
      <div className="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
        <div className="text-center lg:w-2/3 w-full">
          <Preface
            title="Social Media Dashboard"
            subTitle="Total followers, 22400"
          />

          {/* Social Stats */}
          <div className="grid grid-cols-4 gap-3 flex-wrap">
            {socialStats.map((stat) => (
              <MediaCard media={stat} />
            ))}
          </div>

          {/* Overview Today */}
          <div className="my-5 text-xl font-bold">
            <h1 className="text-left dark:text-gray-200">Overview Today</h1>
            <div className="grid grid-cols-4 gap-3 flex-wrap">
              {overviewStats.map((over, idx) => (
                <OverViewCard over={over} key={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Main;
