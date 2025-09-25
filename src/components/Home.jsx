import React from "react";

const Home = () => {
  return (
    <section className="text-gray-400 bg-gray-900 body-font px-30 ">
      <div
        className="container  flex px-20 py-24 md:flex-row flex-col items-center"
        bis_skin_checked="1"
      >
        <div
          className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center"
          bis_skin_checked="1"
        >
          <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-white">
            Before they sold out
            <br className="hidden lg:inline-block" />
            readymade gluten
          </h1>
          <p className="mb-8 leading-relaxed">
            Copper mug try-hard pitchfork pour-over freegan heirloom neutra air
            plant cold-pressed tacos poke beard tote bag. Heirloom echo park
            mlkshk tote bag selvage hot chicken authentic tumeric truffaut
            hexagon try-hard chambray.
          </p>
          <div className="flex justify-center" bis_skin_checked="1">
            <button className="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">
              Button
            </button>
            <button className="ml-4 inline-flex text-gray-400 bg-gray-800 border-0 py-2 px-6 focus:outline-none hover:bg-gray-700 hover:text-white rounded text-lg">
              Button
            </button>
          </div>
        </div>
        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6" bis_skin_checked="1">
          <img
            className="object-cover object-center rounded h-96 w-full"
            alt="hero"
            src="https://images.pexels.com/photos/5816299/pexels-photo-5816299.jpeg?_gl=1*86lyyr*_ga*MTgwMDg3MTAwLjE3NDM0MTA0NTI.*_ga_8JE65Q40S6*czE3NTg4MDczODgkbzMkZzEkdDE3NTg4MDc0MTQkajM0JGwwJGgw"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
