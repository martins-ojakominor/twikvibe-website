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


function App() {
    const [showSplashScreen, setShowSplashScreen] = useState(true);

    // this will be used to hide header from certain pages like login and signup and other pages its not needed
    const [showHeader, setShowHeader] = useState(true);

    // this will be used as the back button for the site and 
    const [showBackButton, setShowBackButton] = useState(false);

    const [showChat, setShowChat] = useState(false);

    // this will be available for all the pages that will be used to pass chat variabels
    const [selectedUser, setSelectedUser] = useState({
        userId: null,
        fullName: null,
        profilePicture: null,
        userName: null
    });


    return (
        <div className='app'>
            {/* show splash screen for some seconds */}
            {showSplashScreen
            ?<SplashScreen setShowSplashScreen={setShowSplashScreen}/> 
            :<>
                {showHeader&&<Header setShowChat={setShowChat} showBackButton={showBackButton}/>}
                <Routes>
                {/* authenticated routes */}
                {/* <Route element={<AuthenticatedRoutes/>}> */}
                    <Route path='/' element={<Homepage />}/>
                    <Route path='/:userName' element={<ProfilePage setSelectedUser={setSelectedUser} selectedUser={selectedUser} setShowChat={setShowChat}/>}/>
                    <Route path='/post/:postId' element={<PostDetailPage/>}/>
                    <Route path='/create' element={<CreatePostPage/>}/>
                    <Route path='/search' element={<Searchpage/>}/>
                    <Route path='/notifications' element={<Notificationspage/>}/>
                    {/* <Route path='/inbox' element={<Inboxpage setShowHeader={setShowHeader}/>}/> */}
                {/* </Route> */}

                {/* unauthenticated routes */}
                {/* <Route element={<UnAuthenticatedRoutes/>}> */}
                    <Route path='/login' element={<Loginpage/>}/>
                    <Route path='/signup' element={<Signuppage setShowHeader={setShowHeader}/>}/>
                    <Route path='/reset-password' element={<ResetPassword/>}/>
                    <Route path='/activate-email' element={<ActivateEmailpage/>}/>
                {/* </Route> */}

                <Route path='*' element={<Notfoundpage/>}/>
                
            </Routes>
            {showHeader&&<MobileNav setShowChat={setShowChat}/>}

            {showChat&&<ChatInbox showChat={showChat} setSelectedUser={setSelectedUser} selectedUser={selectedUser} setShowChat={setShowChat}/>}

            </>}
        </div>
    );
}

export default App;
