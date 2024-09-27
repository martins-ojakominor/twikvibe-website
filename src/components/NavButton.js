import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

const NavigationIcon = styled.div`
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px;
    cursor: pointer;
    border-radius: 5px;
    width: 40px;
    
    
    &:hover{
        background: var(--twikVibe-dark-grey-bg);
    }
`;
const NavButton = ({icon, link, setShowChat, grey}) => {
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
            {link
                ?<NavLink onClick={handleClick}
                    style={{
                        transform: `scale(${scale})`,
                    }} className='transparent_click inactive' to={link}>
                    <NavigationIcon>
                        {icon}
                    </NavigationIcon>
                </NavLink>
                :<NavigationIcon onClick={()=>{
                    handleClick();
                    setShowChat(prev=>!prev)
                }}
                    style={{
                        transform: `scale(${scale})`,
                        color: grey
                    }} className='transparent_click'>
                    {icon}
                </NavigationIcon>}
        </>
        
        
    );
};

export default NavButton;
