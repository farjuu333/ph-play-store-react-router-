import React from 'react';
import Banner from '../../Components/homepage/Banner';
import Stats from '../../Components/homepage/Stats';
import TrendingApps from '../../Components/homepage/TrendingApps';


const HomePage = () => {
  
    return (
        <div>
            <Banner></Banner>
            <Stats></Stats>
            <TrendingApps></TrendingApps>
        </div>
    );
};

export default HomePage;