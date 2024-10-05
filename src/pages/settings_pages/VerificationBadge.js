import styled from "styled-components";
import { IoArrowBackOutline } from "react-icons/io5"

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
    width: 20px;
    height: 20px;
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
    font-size: 15px;
    display: flex;
    // justify-content: space-between;
    align-items: center;
    gap: 10px;
`;
const VerficationTextDescription = styled.h4`
    color: var(--twikVibe-light-text-color);
    font-size: 14px;
    font-weight: 500;
`;






// modal designs here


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
    width: 500px;
    position: relative;
`;

const VerificationModalHeader = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

const VerificationModalHeaderTitle = styled.div`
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
    width: 20px;
    height: 20px;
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
    display: flex;
    flex-direction: column;
    gap: 20px;
`;


const DurationSection = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    position: relative;
    max-height: 50vh;
    min-height: 20vh;
    overflow-y: auto;
`;
const DurationItem = styled.div`
    padding: 10px;
    border-radius: 10px;
    background: var(--twikVibe-dark-theme-color);
    color: var(--twikVibe-light-text-color);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;
    border: solid 2px var(--twikVibe-dark-theme-color)

    // &:hover{
    //     background: var(--twikVibe--darker-transparent-black-color);
    // }
`;

const DurationItemTextCon = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`;

const ActionButton = styled.div`
    padding: 15px;
    background: var(--twikVibe-brand-color);
    color: var(twikvibe-white-color);
    border-radius: 10px;
    text-align: center;
    cursor: pointer;

`;


// selected duration styles

const SelectedDurationModal = styled.div`
    background: var(--twikVibe-dark-grey-bg);
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    border-radius: 10px;
    width: 300px;
`;
const BigBadge = styled.div`
    width: 50px;
    height: 50px;
    position: relative;
`;


const HasSelectedDescription = styled.h4`
    color: var(--twikVibe-light-text-color);
    font-size: 14px;
    font-weight: 500;
    text-align: center;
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

    const durations = [
        {
            duration: '1 month',
            description: 'Get subscribed for one month',
            price: 5,
            subscriptionType: 'Monthly plan',
        },
        {
            duration: '2 months',
            description: 'Get subscribed for two months',
            price: 10,
            subscriptionType: 'Monthly plan',
        },
        {
            duration: '3 months',
            description: 'Get subscribed for three months',
            price: 15,
            subscriptionType: 'Monthly plan',
        },
        {
            duration: '5 months',
            description: 'Get subscribed for five months',
            price: 25,
            subscriptionType: 'Monthly plan',
        },
        {
            duration: '6 months',
            description: 'Get subscribed for six months',
            price: 26,
            subscriptionType: 'Monthly plan',
            discount: -4
        },
        {
            duration: '8 months',
            description: 'Get subscribed for eight months',
            price: 35,
            subscriptionType: 'Monthly plan',
        },
        {
            duration: '10 months',
            description: 'Get subscribed for ten months',
            price: 40,
            subscriptionType: 'Monthly plan',
        },
        {
            duration: '1 year',
            description: 'Get subscribed for one year',
            price: 50,
            subscriptionType: 'Annual plan',
        },
        
       
        
    ]

    const [selectedDuration, setSelectedDuration] = useState({
        duration: '1 month',
        price: 5,
        description: 'Get subscribed for one month'
    })

    const [hasSlected, setHasSelected] = useState(false);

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
                    <IoArrowBackOutline style={{cursor:'pointer'}} color="var(--twikVibe-light-text-color)" onClick={goBack} />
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
                                <Check><FaCheck color="var(--twikVibe-dark-text-color)" size={12}/></Check>
                            </VerficationImageContainer>

                            <VerficationTextContainer>
                                <VerficationTextTitle>{badge.title}</VerficationTextTitle>
                                <VerficationTextDescription>{badge.description}</VerficationTextDescription>
                            </VerficationTextContainer>
                        </VerficationItem>
                    ))}
                </VerficationItemsContainer>
                

                {verificationSeleted&&
                    <VerificationModalBG title="close modal" onClick={()=>{
                        setVerificationSelected(prev=>!prev);
                        setHasSelected(false)
                        }}>

                        {/* check if a duration has been selected */}
                        {hasSlected
                        ?<SelectedDurationModal title="" onClick={(e)=>e.stopPropagation()}>
                            <VerificationModalHeaderTitle>
                                <IoArrowBackOutline style={{cursor: 'pointer', color: "var(--twikVibe-light-text-color)"}} onClick={()=>setHasSelected(false)}  size={17}/>
                                <BigBadge>
                                    <VerficationImage src={selectedVerificationBadge.icon}/>
                                    <Check><FaCheck color="var(--twikVibe-dark-text-color)" size={15}/></Check>
                                </BigBadge>
                                <div/>
                            </VerificationModalHeaderTitle>
                            

                            <HasSelectedDescription>Are you sure you <br/> want to be verified?</HasSelectedDescription>

                            <DurationItem style={{border: 'solid 2px var(--twikVibe-brand-color)'}}>
                                <DurationItemTextCon>
                                    <VerficationTextTitle>
                                        {selectedDuration.duration}

                                        {/* add discount text */}
                                        {selectedDuration.duration==='6 months'&&
                                            <div style={{color: '#00e750', background:'rgba(0, 70, 0)', padding: '5px', borderRadius: '10px', fontSize:'12px', fontWeight:'500'}}>
                                                $4 discount
                                            </div>}
                                    </VerficationTextTitle>
                                    <VerficationTextDescription>{selectedDuration.description}</VerficationTextDescription>
                                </DurationItemTextCon>

                                <VerficationTextTitle>${selectedDuration.price}</VerficationTextTitle>

                            </DurationItem>


                                <br/>
                                <br/>
                                <br/>
                                <br/>

                                <HasSelectedDescription>By Verifying, you agree to <br/> our terms and conditions</HasSelectedDescription>

                                <ActionButton>Sure, Proceed</ActionButton>
                        </SelectedDurationModal>

                        // not selected duration sections
                        :<VerificationModalContainer title="" onClick={(e)=>e.stopPropagation()}>
                            <VerificationModalHeader>


                                <VerificationModalHeaderTitle>
                                    <VerficationTextTitle>Pricing And Plans</VerficationTextTitle>
                                    <IconButton onClick={()=>setVerificationSelected(prev=>!prev)} icon={<IoClose color="var(--twikVibe-light-text-color)" size={17}/>}/>
                                </VerificationModalHeaderTitle>
                                
                                <VerficationTextDescription>
                                    You get seen faster when you get a verification badge
                                </VerficationTextDescription>
                                
                            </VerificationModalHeader>
                            
                            <DurationContainer>
                                {/* <DurationHeaderContainer> */}
                                    <VerficationImageAndTitle>
                                        <VerficationImageModalContainer>
                                            <VerficationImageModal src={selectedVerificationBadge.icon}/>
                                            <Check><FaCheck color="var(--twikVibe-dark-text-color)" size={12}/></Check>
                                        </VerficationImageModalContainer>
                                        <VerificationModalTitle>{selectedVerificationBadge.title}</VerificationModalTitle>
                                    </VerficationImageAndTitle>
                                    {/* <DurationHeaderItem>Annually</DurationHeaderItem> */}
                                {/* </DurationHeaderContainer> */}



                                <DurationSection>
                                    {durations.map((dura, index)=>(
                                        <DurationItem style={{border: selectedDuration.duration === dura.duration &&'solid 2px var(--twikVibe-brand-color)'}} key={index} onClick={()=>{
                                            setSelectedDuration((prev)=>({
                                                ...prev,
                                                duration: dura.duration,
                                                price: dura.price,
                                                description: dura.description
                                            }))
                                        }}>
                                            <DurationItemTextCon>
                                                <VerficationTextTitle>
                                                    {dura.duration}

                                                    {/* add discount text */}
                                                    {dura.duration==='6 months'&&
                                                        <div style={{color: '#00e750', background:'rgba(0, 70, 0)', padding: '5px', borderRadius: '10px', fontSize:'12px', fontWeight:'500'}}>
                                                            $4 discount
                                                        </div>}
                                                </VerficationTextTitle>
                                                <VerficationTextDescription>{dura.description}</VerficationTextDescription>
                                            </DurationItemTextCon>

                                            <VerficationTextTitle>${dura.price}</VerficationTextTitle>
                                        </DurationItem>
                                    ))}
                                </DurationSection>

                                <ActionButton onClick={()=>setHasSelected(!hasSlected)}>Next</ActionButton>
                            </DurationContainer>

                            
{/* 
                            {monthsOrAnnual==='months'  ?   (
                                <DurationSection>
                                    month
                                </DurationSection>
                            )   :   (
                                <DurationSection>
                                    annual
                                </DurationSection>
                            )} */}

                        </VerificationModalContainer>}
                    </VerificationModalBG>}
            </InnerContainer>
        </Container>
    )
}

export default VerificationBadge