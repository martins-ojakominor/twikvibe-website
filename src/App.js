import { Route, Routes } from 'react-router-dom';
import './App.css';
import Homepage from './pages/Homepage';
import Loginpage from './pages/ath_pages/Loginpage';
import Signuppage from './pages/ath_pages/Signuppage';
import { useState } from 'react';
import SplashScreen from './pages/SplashScreen';
// import { AuthenticatedRoutes, UnAuthenticatedRoutes } from './utils/PrivateRoutes';
import ActivateEmailpage from './pages/ath_pages/ActivateEmailpage';
import Notfoundpage from './pages/Notfoundpage';
import ResetPassword from './pages/ath_pages/ResetPassword';
import Searchpage from './pages/Searchpage';
import Notificationspage from './pages/Notificationspage';
import Inboxpage from './pages/Inboxpage';
import Header from './components/Header';

function App() {
    const [showSplashScreen, setShowSplashScreen] = useState(true);
    const [showHeader, setShowHeader] = useState(true);


    return (
        <div style={{display:'flex'}}>
            {/* show splash screen for some seconds */}
            {showSplashScreen
            ?<SplashScreen setShowSplashScreen={setShowSplashScreen}/> 
            :<>
                <Header/>
                <Routes>
                {/* authenticated routes */}
                {/* <Route element={<AuthenticatedRoutes/>}> */}
                    <Route path='/' element={<Homepage/>}/>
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
            </>}
        </div>
    );
}

export default App;
