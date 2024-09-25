import { Route, Routes } from 'react-router-dom';
import './App.css';
import Homepage from './pages/HomePage';
import Loginpage from './pages/ath_pages/Loginpage';
import Signuppage from './pages/ath_pages/Signuppage';
import { useState } from 'react';
import SplashScreen from './pages/SplashScreen';
// import { AuthenticatedRoutes, UnAuthenticatedRoutes } from './utils/PrivateRoutes';
import ActivateEmailpage from './pages/ath_pages/ActivateEmailpage';
import Notfoundpage from './pages/NotfoundPage';
import ResetPassword from './pages/ath_pages/ResetPassword';
import Searchpage from './pages/SearchPage';
import Notificationspage from './pages/NotificationspPage';
import Inboxpage from './pages/Inboxpage';
import Header from './components/Header';
import MobileNav from './components/MobileNav';

function App() {
    const [showSplashScreen, setShowSplashScreen] = useState(true);

    // this will be used to hide header from certain pages like login and signup and other pages its not need
    const [showHeader, setShowHeader] = useState(true);

    // this will be used as the back button for the site and 
    const [showBackButton, setShowBackButton] = useState(false);


    return (
        <div className='app'>
            {/* show splash screen for some seconds */}
            {showSplashScreen
            ?<SplashScreen setShowSplashScreen={setShowSplashScreen}/> 
            :<>
                {showHeader&&<Header showBackButton={showBackButton}/>}
                <Routes>
                {/* authenticated routes */}
                {/* <Route element={<AuthenticatedRoutes/>}> */}
                    <Route path='/' element={<Homepage setShowHeader={setShowHeader}/>}/>
                    <Route path='/search' element={<Searchpage/>}/>
                    <Route path='/notifications' element={<Notificationspage/>}/>
                    <Route path='/inbox' element={<Inboxpage/>}/>
                {/* </Route> */}

                {/* unauthenticated routes */}
                {/* <Route element={<UnAuthenticatedRoutes/>}> */}
                    <Route path='/login' element={<Loginpage/>}/>
                    <Route path='/signup' element={<Signuppage/>}/>
                    <Route path='/reset-password' element={<ResetPassword/>}/>
                    <Route path='/activate-email' element={<ActivateEmailpage/>}/>
                {/* </Route> */}

                <Route path='*' element={<Notfoundpage/>}/>
                
            </Routes>
            {showHeader&&<MobileNav/>}
            </>}
        </div>
    );
}

export default App;
