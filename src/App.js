import { Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';
import Homepage from './pages/Homepage';
import Loginpage from './pages/ath_pages/Loginpage';
import Signuppage from './pages/ath_pages/Signuppage';
import { useState } from 'react';
import SplashScreen from './pages/SplashScreen';
import { AuthenticatedRoutes, UnAuthenticatedRoutes } from './utils/PrivateRoutes';
import ActivateEmailpage from './pages/ath_pages/ActivateEmailpage';
import Notfoundpage from './pages/Notfoundpage';

function App() {
    const [showSplashScreen, setShowSplashScreen] = useState(true);
    const navigate = useNavigate();

    return (
        <div>
            {/* show splash screen for some seconds */}
            {showSplashScreen
            ?<SplashScreen navigate={navigate} setShowSplashScreen={setShowSplashScreen}/>
            :<Routes>

                {/* authenticated routes */}
                {/* <Route element={<AuthenticatedRoutes/>}> */}
                    <Route path='/' element={<Homepage/>}/>
                    <Route path='/activate-email' element={<ActivateEmailpage/>}/>
                {/* </Route> */}

                {/* unauthenticated routes */}
                {/* <Route element={<UnAuthenticatedRoutes/>}> */}
                    <Route path='/login' element={<Loginpage/>}/>
                    <Route path='/signup' element={<Signuppage/>}/>
                {/* </Route> */}

                <Route path='/not-found' element={<Notfoundpage/>}/>
                
            </Routes>}
        </div>
    );
}

export default App;
