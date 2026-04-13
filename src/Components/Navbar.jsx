import React from 'react';
import logo from '../assets/images/logo.png'
import { Link, NavLink } from 'react-router';
import { FaGithub } from "react-icons/fa";
import MyNavLink from './shared/MyNavLink';

const Navbar = () => {
    return (
        <nav className=' bg-white shadow py-[8px] '>
            <div className='flex justify-between gap-4 items-center  container mx-auto'>
            <img src={logo} alt="" className='w-[50px]' />
            <ul className='flex justify-between gap-2 items-center'>
                <li>
                    <MyNavLink to={'/'}>Home</MyNavLink>
                     </li>
                <li>
                   
                <MyNavLink to={'/apps'}>Apps</MyNavLink>
                </li>
                <li>
                    
                <MyNavLink to={'/installedApps'}>Installation</MyNavLink>
                </li>
                <li>
                    
                <MyNavLink to={'/dashboard'}>Dashboard</MyNavLink>
                </li>
                
            </ul>
            
            <button className="btn bg-purple-600 text-white"><FaGithub /> Conttribute</button>

            </div>
        </nav>
    );
};

export default Navbar;