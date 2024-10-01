import { Route, Routes } from 'react-router-dom';
import './App.css';
import Homepage from './pages/Homepage';
import Loginpage from './pages/ath_pages/Loginpage';
import Signuppage from './pages/ath_pages/Signuppage';
import { useState } from 'react';
import SplashScreen from './pages/SplashScreen';
// import { AuthenticatedRoutes, UnAuthenticatedRoutes } from './utils/PrivateRoutes';
import ActivateEmailpage from './pages/ath_pages/ActivateEmailpage';
import Notfoundpage from "./pages/Notfoundpage";
import ResetPassword from './pages/ath_pages/ResetPassword';
import Searchpage from "./pages/Searchpage";
import Notificationspage from './pages/NotificationspPage';
// import Inboxpage from './pages/Inboxpage';
import Header from './components/Header';
import MobileNav from './components/MobileNav';
import ProfilePage from './pages/ProfilePage';
import CreatePostPage from './pages/CreatePostPage';
import ChatInbox from './components/ChatInbox';
import PostDetailPage from './pages/PostDetailPage';
import PopupMenu from './components/PopupMenu';
import styled from 'styled-components';
import AccountSettings from './pages/settings_pages/AccountSettings';
import DisplaySettings from './pages/settings_pages/DisplaySettings';
import VerificationBadge from './pages/settings_pages/VerificationBadge';
import Settingspage from './pages/settings_pages/Settingspage';
import WalletPage from "./pages/WalletPage"

const PopupBackground = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 11;
    cursor: pointer;
`;

function App() {
    const [showSplashScreen, setShowSplashScreen] = useState(true);

    // this will be used to hide header from certain pages like login and signup and other pages its not needed
    const [showHeader, setShowHeader] = useState(true);

    // this will be used as the back button for the site and 
    const [showBackButton, setShowBackButton] = useState(false);

    const [showChat, setShowChat] = useState(false);

    const [popupmenuOpen, setPopupMenuOpen] = useState(false);




    return (
        <div className='app'>
            {/* show splash screen for some seconds */}
            {showSplashScreen
            ?<SplashScreen setShowSplashScreen={setShowSplashScreen}/> 
            :<>
                {showHeader&&<Header popupmenuOpen={popupmenuOpen} setPopupMenuOpen={setPopupMenuOpen} setShowChat={setShowChat} showBackButton={showBackButton}/>}
                <Routes>
                {/* authenticated routes */}
                {/* <Route element={<AuthenticatedRoutes/>}> */}
                    <Route path='/' element={<Homepage />}/>
                    <Route path='/:userName' element={<ProfilePage/>}/>
                    <Route path='/post/:postId' element={<PostDetailPage/>}/>
                    <Route path='/create' element={<CreatePostPage/>}/>
                    <Route path='/search' element={<Searchpage/>}/>
                    <Route path='/notifications' element={<Notificationspage/>}/>
                    <Route path='/settings' element={<Settingspage/>}/>
                    <Route path='/settings/my-account' element={<AccountSettings/>}/>
                    <Route path='/settings/display' element={<DisplaySettings/>}/>
                    <Route path='/settings/get-verification-badge' element={<VerificationBadge/>}/>
                    <Route path='/wallet' element={<WalletPage/>}/>
                    
                    {/* <Route path='/inbox' element={<Inboxpage setShowHeader={setShowHeader}/>}/> */}
                {/* </Route> */}

                {/* unauthenticated routes */}
                {/* <Route element={<UnAuthenticatedRoutes/>}> */}
                    <Route path='/login' element={<Loginpage setShowHeader={setShowHeader}/>}/>
                    <Route path='/signup' element={<Signuppage setShowHeader={setShowHeader}/>}/>
                    <Route path='/reset-password' element={<ResetPassword/>}/>
                    <Route path='/activate-email' element={<ActivateEmailpage/>}/>
                {/* </Route> */}

                <Route path='*' element={<Notfoundpage/>}/>
                
            </Routes>
            {showHeader&&<MobileNav setShowChat={setShowChat}/>}

            {showChat&&<ChatInbox showChat={showChat} setShowChat={setShowChat}/>}

            {popupmenuOpen&&<PopupMenu setPopupMenuOpen={setPopupMenuOpen}/>}

            {popupmenuOpen&&<PopupBackground title="close modal" onClick={()=>setPopupMenuOpen(false)}/>}

            </>}
        </div>
    );
}

export default App;
