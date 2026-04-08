import React from 'react';
import Banner from '../../components/homapage/Banner';
import Stats from '../../components/homapage/Stats';
import TrendingApps from '../../components/homapage/TrendingApps';

const Homepage = () => {
    return (
        <div>
            <Banner></Banner>
            <Stats></Stats>
            <TrendingApps></TrendingApps>
        </div>
    );
};

export default Homepage;