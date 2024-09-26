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
    
    
    &:hover{
        background: var(--twikVibe-dark-grey-bg);
    }
`;

const MobileNavButton = ({text, link}) => {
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
        <NavLink style={{flex:'1'}} className='transparent_click inactive' to={link}>
            <NavigationIcon
                onClick={handleClick}
                style={{
                    transform: `scale(${scale})`,
                }}
                >
                {text}
            </NavigationIcon>
        </NavLink>
        
    );
};

export default MobileNavButton;
