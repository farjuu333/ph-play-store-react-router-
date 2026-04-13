import React, { useEffect, useState } from 'react';
import { HashLoader } from 'react-spinners';
import AppCard from '../../Components/ui/AppCard';
import useApps from '../../hooks/useApps';

const Apps = () => {

    const {apps,loading}=useApps();
   
    console.log(apps,loading);
    return (
        <div className='container mx-auto my-10 '>
            <div className='mb-12 text-center max-w-[50%] mx-auto'>
                <h2 className='font-bold text-4xl'> All Apps</h2>
            <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos quisquam incidunt iure illum corrupti suscipit minus quis! Iusto numquam, ratione autem blanditiis accusantium, asperiores beatae a, doloremque doloribus deleniti voluptatem?

            </p>
            </div>
             {loading?(<div className='flex justify-center items-center'><HashLoader color="#c724f0" /></div>
        ):(
        <div className='grid grid-cols-3 gap-5'>
                {
                apps.map((app,ind)=>{
                    return <AppCard app={app} key={ind}></AppCard>
                    
                })
            }
            </div>)}
        </div>
    );
};

export default Apps;