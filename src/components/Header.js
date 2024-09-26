import { Link, NavLink } from "react-router-dom";
import styled from "styled-components"
import NavButton from "./NavButton";
import { useState } from "react";

const Container = styled.div`
    position: sticky;
    top: 0;
    z-index: 10;
`;

const DesktopContainer = styled.div`
    display: flex;
    position: sticky;
    top: 6px;
    z-index: 10;
    padding: 0px 10px;
    height: 100vh;
    flex-direction: column;
    overflow: hidden;
    justify-content: space-between;
    width: 250px;
    gap: 15px;
    overflow-y: auto;
    
    @media screen and (max-width: 600px){
        display: none;
    }
`;

const LogoContainer = styled.div`
    text-align: center;
    margin-top: 25px;
    cursor: pointer;
    transition: transform 0.2s ease;

    &:hover {
        transform: scale(1.9);
    }
          @media screen and (max-width: 600px){
        margin-top:10px;
    }
`;
const Logo = styled.img``;

const NavigationContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    flex-direction: column;
    margin-top:-150px;
`;

const MenuContainer = styled.div`
    height: 50px;
    width: 50px;
    border-radius: 100%;
    color: var(--twikvibe-grey-color);
    margin-bottom: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    width:250px;
    &:hover {
        color: var(--twikVibe-light-text-color);
    }
`;


const MobileContainer = styled.div`
    display: none;
    justify-content: space-between;
    padding: 10px;

    @media screen and (max-width: 600px){
        display: flex;
    }
`;



// side bar | side navigation 
const Header = ({ showBackButton }) => {

    const [logoScale, setLogoScale] = useState(1);
    const [menuScale, setMenuScale] = useState(1);
    const [menuColor, setMenuColor] = useState(null);

    const userName = localStorage.getItem('userName');

    const handleLogoClick = () => {
        setLogoScale(prevScale => prevScale - 0.09);
        setTimeout(() => {
            setLogoScale(1);
        }, 200);
    };

    const handleMenuClick = () => {
        setMenuScale(prevScale => prevScale - 0.09);
        setMenuColor('var(--twikVibe-light-text-color)')
        
        setTimeout(() => {
            setMenuScale(1);
        }, 200);
    };

    return (
        <Container>

            {/* side bar for desktop screen */}
            <DesktopContainer>
        
                <Link className='transparent_click' to='/'>
                    <LogoContainer style={{transform: `scale(${logoScale})`}} onClick={handleLogoClick}>
                        logo
                    </LogoContainer>
                </Link>

                <NavigationContainer>
                    
                    <NavButton text='ico' link='/'/>
                    <NavButton text='icon' link='/search'/>
                    <NavButton text='icon' link='/create'/>
                    <NavButton text='icon' link='/inbox'/>
                    <NavButton text='icon' link='/notifications'/>
                    <NavButton text='icon' link={`/profile/@${userName}`}/>

                </NavigationContainer>

                <MenuContainer style={{ transform: `scale(${menuScale})`, color: menuColor&&menuColor }} onClick={handleMenuClick}>
                    menu
                </MenuContainer>

            </DesktopContainer>

            {/* header for mobile */}
            <MobileContainer>
                <div></div>

                <Link className='transparent_click' to='/'>
                    <LogoContainer style={{transform: `scale(${logoScale})`}} onClick={handleLogoClick}>
                        logo
                    </LogoContainer>
                </Link>

                <div></div>

            </MobileContainer>
        </Container>
        
    )
}

export default Header

// import { NavLink } from "react-router-dom";
// import styled from "styled-components"
// import NavButton from "./ScalableButton";

// const Container = styled.div`
//     display: flex;
//     width: 1200px;
//     margin: auto;
//     position: sticky;
//     top: 0;
//     z-index: 10;
//     padding: 10px;
// `;
// const LeftContainer = styled.div`
//     flex: 1;
// `;
// const MiddleContainer = styled.div`
//     flex: 2;
// `;
// const NavigationContainer = styled.div`
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     gap: 20px;
// `;
// const NavigationIcon = styled.div`
//     flex: 1;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     padding: 20px;
//     cursor: pointer;
//     border-radius: 5px;
    


//     &:hover{
//         background: var(--twikVibe-dark-grey-bg);
//         scale: 1
//     }
// `;
// const RightContainer = styled.div`
//     flex: 1;
// `;


// const Header = () => {
//     return (
//         <Container>
//             {/* left section with logo ============================================================= */}
//             <LeftContainer>

//             </LeftContainer>

//             {/* middle section with icons ============================================================= */}
//             <MiddleContainer>
                
//                 <NavigationContainer>

//                     <NavLink to='/'>
//                         <NavButton text='icon'/>
//                         {/* <NavigationIcon>icon</NavigationIcon> */}
//                     </NavLink>
//                     <NavLink to='/search'>
//                         <NavigationIcon>icon</NavigationIcon>
//                     </NavLink>
//                     <NavLink to='/create'>
//                         <NavigationIcon>icon</NavigationIcon>
//                     </NavLink>
//                     <NavLink to='/inbox'>
//                         <NavigationIcon>icon</NavigationIcon>
//                     </NavLink>
//                     <NavLink to='/notifications'>
//                         <NavigationIcon>icon</NavigationIcon>
//                     </NavLink>
//                     <NavLink to='/profile'>
//                         <NavigationIcon>icon</NavigationIcon>
//                     </NavLink>
                    

//                 </NavigationContainer>

//             </MiddleContainer>

//             <RightContainer>

//             </RightContainer>
//         </Container>
//     )
// }

// export default Header

