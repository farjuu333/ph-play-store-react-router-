import React, { useContext, useState } from 'react';
import { useParams } from 'react-router';
import useApps from '../../hooks/useApps';
import { HashLoader } from 'react-spinners';
import { InstalledAppsContext } from '../../context/installedAppsContext';
import { toast } from 'react-toastify';

const AppDetails = () => {
    const {id} = useParams()
     console.log( id,"id")
    const {apps,loading}=useApps();
   

    const expectedApp=apps.find((app)=>String(app.id) === id);

    // const [installedApps,setInstalledApps]=useState([]);
     const {installedApps,setInstalledApps}= useContext(InstalledAppsContext);

    
if(loading){
    return (<div className='h-[60vh] flex justify-center items-center'><HashLoader color="#c724f0" /></div>)
}
const handleInstalledApp=()=>{
    setInstalledApps([...installedApps,expectedApp]);
    toast.success(`${expectedApp.title} is installed!`);
}
console.log(installedApps,'installedApps');

    return (
        <div className='container mx-auto'>
            <div className='shadow p-6 space-y-2 text-center'>
            <img src={expectedApp.image} alt="" className='mx-auto h-[250px] w-auto'/>
            <h2 className='font-semibold text-3xl'>{expectedApp.title}</h2>
            <p>Developed by:{" "} <span className='text-purple-500'>{expectedApp.companyName}</span>{" "}</p>
            <button className='btn bg-purple-600 text-white' onClick={handleInstalledApp}>Install Now</button></div>
            
        </div>
    );
};

export default AppDetails;
