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
    
    
`;

const MobileNavButton = ({icon, link, setShowChat, grey}) => {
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
            :<NavigationIcon
                onClick={()=>{
                    handleClick();
                    setShowChat(prev=>!prev)
                }}
                style={{
                    color: grey,
                    transform: `scale(${scale})`,
                }}
                >
                {icon}
            </NavigationIcon>}
        </>
        
    );
};

export default MobileNavButton;
