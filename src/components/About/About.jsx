

import React from 'react'

export default function About() {
  return (
      <div className="py-16 bg-white">
          <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
              <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                  <div className="md:5/12 lg:w-5/12">
                      <img
                          src="https://www.seekpng.com/png/full/26-268987_ariana-grande-png-by-maarcopngs-da69k9m-ariana-grande.png"
                          alt="image"
                      />
                  </div>
                  <div className="md:7/12 lg:w-6/12">
                      <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                          Ariana Grande
                      </h2>
                      <p className="mt-6 text-gray-600">
                          Ariana Grande (born 1993) is an American singer, songwriter, 
                          and actress renowned for her four-octave vocal range and signature pop/R&B style. Rising to fame on Nickelodeon's Victorious, she became a chart-topping global superstar with hits like "Thank U, Next," winning multiple Grammys and breaking numerous Billboard records.
                      </p>
                      <p className="mt-4 text-gray-600">
                           She has won multiple Grammy Awards, Brit Awards, and over 20 Guinness World Records. She was the first artist to hold the top three spots on the Billboard Hot 100 simultaneously.
                      </p>
                  </div>
              </div>
          </div>
      </div>
  );
}