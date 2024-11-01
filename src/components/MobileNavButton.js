import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

const NavigationIcon = styled.div`
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 15px 0px;
    cursor: pointer;
    border-radius: 5px;
    position: relative;
    
`;

const FloatingNumberCount = styled.div`
    position: absolute;
    right: 0px;
    top: 0px;
    // width: 20px;
    padding: 3px 5px;
    // height: 20px;
    border-radius: 20px;
    background: var(--twikVibe-brand-color);
    color: var(--twikvibe-white-color);
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;
`;

const MobileNavButton = ({icon, link, unreadChatCount, grey, totalUnreadNotifications, setShowNotifications}) => {
    const [scale, setScale] = useState(1);
    
    const handleClick = () => {
        // Increase the scale on click
        setScale(prevScale => prevScale - 0.09);
        
        // Reset scale after a short delay
        setTimeout(() => {
        setScale(1);
        }, 200);
    };

    return (
        <>
            {link?
            <NavLink style={{flex:'1'}} className='transparent_click inactive' to={link}>
                <NavigationIcon
                    onClick={handleClick}
                    style={{
                        transform: `scale(${scale})`,
                    }}
                    >
                    {icon}
                </NavigationIcon>
            </NavLink>
            :unreadChatCount>=0?
            <NavLink style={{flex:'1'}} className='transparent_click inactive' to={link}>
                <NavigationIcon
                    onClick={handleClick}
                    style={{
                        transform: `scale(${scale})`,
                    }}
                    >
                    {icon}
                    {unreadChatCount>0&&<FloatingNumberCount>{unreadChatCount}</FloatingNumberCount>}
                </NavigationIcon>
            </NavLink>
            
            :totalUnreadNotifications>=0?
            <NavigationIcon>
                {icon}
                {totalUnreadNotifications>0&&<FloatingNumberCount>{totalUnreadNotifications}</FloatingNumberCount>}
            </NavigationIcon>:null}
        </>
        
    );
};

export default MobileNavButton;


// {link
//     ?<NavLink onClick={handleClick}
//         style={{
//             transform: `scale(${scale})`,
//         }} className='transparent_click inactive' to={link}>
//         <NavigationIcon>
//             {icon}
//         </NavigationIcon>
//     </NavLink>

//     // check if the number of unred messages is greater or equal to zero to show it
//     :unreadChatCount>=0
//     ?<NavigationIcon onClick={()=>{
//         handleClick();
//         setShowChat(prev=>!prev)
//     }}
//         style={{
//             transform: `scale(${scale})`,
//             color: grey
//         }} className='transparent_click'>
//         {icon}
//         {unreadChatCount>0&&<FloatingNumberCount>{unreadChatCount}</FloatingNumberCount>}
//     </NavigationIcon>

//     // check if the number of unred messages is greater or equal to zero to show it
//     :totalUnreadNotifications>=0
//     ?<NavigationIcon onClick={()=>{
//         handleClick();
//         setShowNotifications(prev=>!prev)
//     }}
//         style={{
//             transform: `scale(${scale})`,
//             color: grey
//         }} className='transparent_click'>
//         {icon}
//         {totalUnreadNotifications>0&&<FloatingNumberCount>{totalUnreadNotifications}</FloatingNumberCount>}
//     </NavigationIcon>
//     :null}
