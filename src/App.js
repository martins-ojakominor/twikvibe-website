import { Route, Routes } from 'react-router-dom';
import './App.css';
import Homepage from './pages/Homepage';
import Loginpage from './pages/ath_pages/Loginpage';
import Signuppage from './pages/ath_pages/Signuppage';
import { useCallback, useEffect, useState } from 'react';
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

import axios from "axios";
import { API_ROUTE } from "./utils/Api";
import  io  from "socket.io-client";
import { ResetTransactionPin } from './pages/ResetTransactionPin';



const socket = io('http://localhost:5000');

const BottomSpace = styled.div`
    @media screen and (max-width: 600px) {
        height: 100px;
    }
`;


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
    const [showSplashScreen, setShowSplashScreen] = useState(false);

    // this will be used to hide header from certain pages like login and signup and other pages its not needed
    const [showHeader, setShowHeader] = useState(true);

    // this will be used as the back button for the site and 
    const [showBackButton, setShowBackButton] = useState(false);

    const [showChat, setShowChat] = useState(false);

    const [popupmenuOpen, setPopupMenuOpen] = useState(false);


    const userId = localStorage.getItem('userId')

    const [unreadChatCount, setUnreadChatCount] = useState(0);

    // Fetch unread messages count from the server
    const fetchUnreadCount = useCallback(async () => {
        try {
            const response = await axios.get(`${API_ROUTE}getChatList/${userId}`);
            
            // Sum up all unread messages count from the chat list response
            const totalUnread = response.data.reduce((total, chat) => total + (chat.unreadCount || 0), 0);

            // Update the unread count state
            setUnreadChatCount(totalUnread);
        } catch (error) {
            console.error('Error fetching unread count', error);
        }
    }, [userId]);

    // remove side bar 
    useEffect(()=>{
        setShowHeader(false)
    },[setShowHeader])

    // Listen for real-time updates via socket
    useEffect(() => {
        // Fetch the unread count on component mount
        fetchUnreadCount();

        // Listen for the 'chatListUpdate' event to fetch the unread count in real-time
        socket.on('chatListUpdate', fetchUnreadCount);

        return () => {
            // Cleanup the socket listener on component unmount
            socket.off('chatListUpdate');
        };
    }, [userId, fetchUnreadCount, socket]);

    
    useEffect(() => {
        socket.emit('join', userId);

        socket.on('newMessage', (newMessage) => {
            fetchUnreadCount(); // Refresh chat list to update unread counts
        });

        return () => {
            socket.off('newMessage');
        };
    }, [ userId, fetchUnreadCount]);

    return (
        <div className='app'>
            {/* show splash screen for some seconds */}
            {showSplashScreen
            ?<SplashScreen setShowSplashScreen={setShowSplashScreen}/> 
            :<>
                {showHeader&&<Header unreadChatCount={unreadChatCount} popupmenuOpen={popupmenuOpen} setPopupMenuOpen={setPopupMenuOpen} setShowChat={setShowChat} showBackButton={showBackButton}/>}
                <Routes>
                {/* authenticated routes */}
                {/* <Route element={<AuthenticatedRoutes/>}> */}
                    <Route path='/' element={<Homepage setShowHeader={setShowHeader} />}/>
                    <Route path='/:userName/post/:postId' element={<PostDetailPage setShowHeader={setShowHeader}/>}/>
                    <Route path='/:username' element={<ProfilePage setShowHeader={setShowHeader}/>}/>
                    <Route path='/create' element={<CreatePostPage setShowHeader={setShowHeader}/>}/>
                    <Route path='/search' element={<Searchpage setShowHeader={setShowHeader}/>}/>
                    <Route path='/search/:searchType' element={<Searchpage setShowHeader={setShowHeader}/>}/>
                    <Route path='/notifications' element={<Notificationspage setShowHeader={setShowHeader}/>}/>
                    <Route path='/settings' element={<Settingspage setShowHeader={setShowHeader}/>}/>
                    <Route path='/settings/my-account' element={<AccountSettings setShowHeader={setShowHeader}/>}/>
                    <Route path='/settings/display' element={<DisplaySettings setShowHeader={setShowHeader}/>}/>
                    <Route path='/settings/get-verification-badge' element={<VerificationBadge setShowHeader={setShowHeader}/>}/>
                    <Route path='/wallet' element={<WalletPage setShowHeader={setShowHeader}/>}/>
                    <Route path='/reset-transaction-pin' element={<ResetTransactionPin setShowHeader={setShowHeader}/>}/>
                    
                    {/* <Route path='/inbox' element={<Inboxpage setShowHeader={setShowHeader}/>}/> */}
                {/* </Route> */}

                {/* unauthenticated routes */}
                {/* <Route element={<UnAuthenticatedRoutes/>}> */}
                    <Route path='/login' element={<Loginpage setShowHeader={setShowHeader}/>}/>
                    <Route path='/signup' element={<Signuppage setShowHeader={setShowHeader}/>}/>
                    <Route path='/reset-password' element={<ResetPassword setShowHeader={setShowHeader}/>}/>
                    <Route path='/activate-email' element={<ActivateEmailpage setShowHeader={setShowHeader} />}/>
                {/* </Route> */}

                <Route path='*' element={<Notfoundpage/>}/>
                
            </Routes>
            {showHeader&&<MobileNav unreadChatCount={unreadChatCount} setShowChat={setShowChat}/>}

            {showChat&&<ChatInbox showChat={showChat} setShowChat={setShowChat}/>}

            {popupmenuOpen&&<PopupMenu setPopupMenuOpen={setPopupMenuOpen}/>}

            {popupmenuOpen&&<PopupBackground title="close modal" onClick={()=>setPopupMenuOpen(false)}/>}
            

            <BottomSpace/>
            </>}


        </div>
    );
}

export default App;
