import styled from "styled-components";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import RegularBadge from "../../assets/icons/regular_verification_badge.svg";
import SilverBadge from "../../assets/icons/silver_verification_badge.svg";
import BusinessBadge from "../../assets/icons/business_verification_badge.svg";
import PrideBadge from "../../assets/icons/pride_verification_tag.svg";
import { FaCheck } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import IconButton from "../../components/IconButton";
import { useState } from "react";

const Container = styled.div`
    flex: 1;
`;

const InnerContainer = styled.div`
    width: 500px;
    display: flex;
    flex-direction: column;
    gap: 15px;
    margin: auto;
    
    
    
    @media screen and (max-width: 600px){
        width: auto;
        padding: 10px;
    }
`;
const HeaderContainer = styled.h1`
    display: flex;
    align-items: center;
    color: var(--twikVibe-light-text-color);
    font-size: 18px;
    gap: 20px;
    position: sticky;
    top: 0px; 
    // justify-content: space-between;
    z-index: 5;
    background: var(--twikVibe-dark-theme-bg-color);
    padding: 10px 0px;

    @media screen and (max-width: 600px){
        top: 50px; 
    }
`;
const Title = styled.h1`
    color: var(--twikVibe-light-text-color);
    font-size: 16px;
`;
const Description = styled.h4`
    color: var(--twikvibe-grey-color);
    font-size: 14px;
`;
const VerficationItemsContainer = styled.div``;
const VerficationItem = styled.div`
    border-radius: 10px;
    padding: 10px;
    // border: solid 1px var(--twikvibe-grey-color);
    display: flex;
    gap: 10px;
    cursor: pointer;
    align-items: center;

    &:hover{
        background: var(--twikVibe--darker-transparent-black-color);
    }
`;
const VerficationImageContainer = styled.div`
    position: relative;
    width: 30px;
    height: 30px;
`;
const VerficationImage = styled.img`
    width: 100%;
    height:100%;
`;
const Check = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top:0;
    left:0;
    right:0;
    bottom:0;
`;
const VerficationTextContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
`;
const VerficationTextTitle = styled.h1`
    color: var(--twikVibe-light-text-color);
    font-size: 16px;
`;
const VerficationTextDescription = styled.h4`
    color: var(--twikVibe-light-text-color);
    font-size: 14px;
    font-weight: 500;
`;


const VerificationModalBG = styled.div`
    position: fixed;
    top: 0;
    right: 0;
    left: 0;
    bottom: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    background: var(--twikVibe--darker-transparent-black-color);
    z-index: 11;
    padding: 10px;
`;
const VerificationModalContainer = styled.div`
    background: var(--twikVibe-dark-grey-bg);
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    border-radius: 10px;
    max-height: 90vh;
    min-height: 20vh;
    overflow-y: auto;
    width: 600px;
    // position: relative;
`;

const VerificationModalHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const VerficationImageAndTitle = styled.div`
    display: flex;
    gap: 10px;
    align-items: center;
`;

const VerficationImageModalContainer = styled.div`
    position: relative;
    width: 23px;
    height: 23px;
`;
const VerficationImageModal = styled.img`
    width: 100%;
    height:100%;
`;

const VerificationModalTitle = styled.div`
    color: var(--twikVibe-light-text-color);
    font-size: 15px;
    font-weight: 600;

`;

const DurationContainer = styled.div`
    
`;
const DurationDropdownContainer = styled.div`
    position: absolute;
    // padding: 5px;
    border-radius: 10px;
    box-shadow: 0px 4px 15px rgba(0,0,0,0.1);
    // border: solid .2px var(--twikvibe-grey-color);
    background: var(--twikVibe-dark-grey-bg);
    width: 100%;
    // top: 50px;
    left: 0px;
    z-index: 12;
    position: relative;
    height: 200px;
    overflow-y: auto;
    width: 200px
`;
const DurationItem = styled.div`
    padding: 10px;
    border-radius: 10px;
    background: var(--twikVibe-dark-grey-bg);
    color: var(--twikVibe-light-text-color);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;

    &:hover{
        background: var(--twikVibe--darker-transparent-black-color);
    }
`;
const DurationText = styled.div``;

const DropdownButton = styled.button`
    padding: 15px;
    border-radius: 10px;
    background: var(--twikVibe-dark-grey-bg);
    color: var(--twikVibe-light-text-color);
    cursor: pointer;
    font-size: 15px;
    border: solid 2px var(--twikVibe--darker-transparent-black-color);
    // width: 100%;
    text-align: center;

    &:hover{
        background: var(--twikVibe--darker-transparent-black-color);
    }

    @media screen and (max-width: 500px){
        margin-top: 20px;
    }
`;



const VerificationBadge = () => {

    const verificationBadges = [
        {
            title: 'Regular Tag',
            image: RegularBadge,
            description: '$3 / month. '
        },
        {
            title: 'Silver (Professional)',
            image: SilverBadge,
            description: '$4 / month. '
        },
        {
            title: 'Gold (Business)',
            image: BusinessBadge,
            description: '$5 / month. \nComes with Business Flag e.g \nAccess To Unlimited Tools',
        },
        {
            title: 'Pride Tag',
            image: PrideBadge,
            description: '$4 / month. '
        },
    ]
    const durationInMonths = [1,2,3,4,5,6,7,8,9,10,11,12]

    const [verificationSeleted, setVerificationSelected] = useState(false);
    const [selectedVerificationBadge, setSelectedVerificationBadge] = useState({
        icon: null,
        title: null,
    });

    const navigate = useNavigate();
    
    const goBack=()=>{
        navigate(-1);
    }
    return (
        <Container>
            <InnerContainer>
                <HeaderContainer>
                    <FaArrowLeftLong style={{cursor:'pointer'}} color="var(--twikVibe-light-text-color)" onClick={goBack} />
                    Get Verified
                </HeaderContainer>

                <Title>Get Verified </Title>
                <Description>Get Verified And Gain Access To Exclusive Features and Style.</Description>

                <VerficationItemsContainer>
                    {verificationBadges.map((badge, index)=>(
                        <VerficationItem onClick={()=>{
                            setVerificationSelected(prev=>!prev);

                            setSelectedVerificationBadge((prev)=>({
                                ...prev,
                                icon: badge.image,
                                title: badge.title
                            }));
                        }} key={index}>
                            <VerficationImageContainer>
                                <VerficationImage src={badge.image}/>
                                <Check><FaCheck color="black" size={15}/></Check>
                            </VerficationImageContainer>

                            <VerficationTextContainer>
                                <VerficationTextTitle>{badge.title}</VerficationTextTitle>
                                <VerficationTextDescription>{badge.description}</VerficationTextDescription>
                            </VerficationTextContainer>
                        </VerficationItem>
                    ))}
                </VerficationItemsContainer>
                

                {verificationSeleted&&
                    <VerificationModalBG title="close modal" onClick={()=>setVerificationSelected(prev=>!prev)}>
                        <VerificationModalContainer title="" onClick={(e)=>e.stopPropagation()}>
                            <VerificationModalHeader>

                                <VerficationImageAndTitle>
                                    <VerficationImageModalContainer>
                                        <VerficationImageModal src={selectedVerificationBadge.icon}/>
                                        <Check><FaCheck color="black" size={12}/></Check>
                                    </VerficationImageModalContainer>
                                    <VerificationModalTitle>{selectedVerificationBadge.title}</VerificationModalTitle>
                                </VerficationImageAndTitle>
                                
                                <IconButton onClick={()=>setVerificationSelected(prev=>!prev)} icon={<IoClose color="var(--twikVibe-light-text-color)" size={17}/>}/>
                            </VerificationModalHeader>
                            
                            <DurationContainer>
                                <DropdownButton>1 Month</DropdownButton>
                                <DurationDropdownContainer>
                                    {durationInMonths.map((duration, index)=>(
                                        <DurationItem key={index}>{duration} Month</DurationItem>
                                    ))}
                                </DurationDropdownContainer>
                            </DurationContainer>

                        </VerificationModalContainer>
                    </VerificationModalBG>}
            </InnerContainer>
        </Container>
    )
}

export default VerificationBadge