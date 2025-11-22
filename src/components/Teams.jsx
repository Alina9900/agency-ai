import React from 'react';
import Title from './Title';
import { teamData } from '../assets/assets';

function Teams() {
  return (
    <div className="flex flex-col items-center gap-7 px-4 xm:px-12 lg:px-24 xl:px-40 pt-28 text-gray-800 dark:text-white">
      <Title
        title="Meet the team"
        decription="A passionate team of digital experts dedicated to your brand's success."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {teamData.map((data, index) => (
          <div
            key={index}
            className="flex sm-sm:flex-col items-center gap-5 p-4 rounded-xl border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-xl shadow-gray-100 dark:shadow-white/5 hover:scale-103 transition-all duration-300"
          >
            <img src={data.image} alt="" className="w-12 h-12 rounded-full" />
            <div className='flex-1'>
              <h3 className='font-bold text-sm'>{data.name}</h3>
              <p className='text-sm opacity-60'>{data.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Teams;
