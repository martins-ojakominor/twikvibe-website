import React, { useEffect } from 'react';

const SplashScreen = ({ setShowSplashScreen }) => {

    useEffect(() => {

        setTimeout(() => {
            setShowSplashScreen(false);
            
        }, 2000);
    }, [setShowSplashScreen]);

    return (
        <div>SplashScreen loading...</div>
    );
};

export default SplashScreen;
