
import styled from "styled-components"
import { IoArrowBackOutline } from "react-icons/io5"
import { SlOptionsVertical } from "react-icons/sl";
import { BiTransferAlt } from "react-icons/bi"

const Container=styled.div`
display:flex;
flex-direction:column;
align-items:center;
flex:1;
padding:15px;
color:var(--twikVibe-light-theme-color);
gap:3em;
`;

const WalletHeader = styled.div`
display:flex;
justify-content:space-between;
align-items:center;
gap:10em;
background:var(--twikVibe-dark-theme-bg-color);
padding:15px;
top:0px;
position:sticky;
`;

const WalletHeaderTxt = styled.h4`
font-size:16px;
`;


const WalletBalanceContainer = styled.div`
display:flex;
flex-direction:column;
gap:4em;
align-items:center;
`;

const WalletBalancePrice=styled.h2``;

const WalletBtnContainer = styled.div`
display:flex;
gap:2em;
`;

const TransactionBtn =styled.button`
font-size:13px;
padding:15px;
background:blue;
border-radius:100px;
width:120px;
border-style:solid;
border-color:transparent;
background:var(--twikVibe-dark-btn-color);
color:var(--twikVibe-light-theme-color);
`;


const TransactionHeaderContainer = styled.div`
display:flex;
justify-content:space-between;
gap:18em;
align-items:center;
`;

const TransactionParentContainer =styled.div`
display:flex;
flex-direction:column;
gap:1.5em;
`;

const TransactionHeaderTxt=styled.h5``;

const TransactionBoxContainer= styled.div`
padding:20px;
width:89%;
height:30px;
background:var(--twikVibe-dark-grey-bg);
border-radius:10px;
display:flex;
align-items:center;
gap:0.9em;
`;

const TransactionLogoContainer = styled.div``;

const TransactionParentStatusTxtContainer=styled.div`
display:flex;
flex-direction:column;
gap:5px;
color:var(--twikVibe-light-theme-color);
`;

const TransactionMainStatusTxt=styled.h3`
font-size:14px;
color:var(--twikVibe-light-theme-color);
`;

const TransactionStatementStatusTxt=styled.p`
font-size:13px;
color:var(--twikVibe-light-theme-color);
`;

const WalletPage =()=>{

    const dummyData=[
        {
            transactionType:'Transfer',
            statement:"You transferred $20 to @Pinkie"
        },
        {
            transactionType:'Deposit',
            statement:"You Deposited $200 "
        },
        {
            transactionType:'Withdraw',
            statement:"You withdrawed $200"
        },
        {
            transactionType:'Deposit',
            statement:"You Deposited $20"
        },
        {
            transactionType:'Transfer',
            statement:"You Transfered $10 to @Biggie"
        }
    ]



    return (
        <Container>
        
        {/* Wallet Header section*/}
        <WalletHeader>
            <IoArrowBackOutline size={20} />
            <WalletHeaderTxt>Wallet</WalletHeaderTxt>
            <SlOptionsVertical size={20} />
        </WalletHeader>

        {/* ?wallet balance section */}
        <WalletBalanceContainer>
            <WalletBalancePrice>$100.00</WalletBalancePrice>

            {/* Wallet btn Section*/}
            <WalletBtnContainer>
                <TransactionBtn style={{cursor:"pointer"}}>Withdraw</TransactionBtn>
                <TransactionBtn style={{cursor:"pointer"}}>Fund</TransactionBtn>
                <TransactionBtn style={{cursor:"pointer"}}>Transfer</TransactionBtn>
            </WalletBtnContainer>
        </WalletBalanceContainer>


        {/* Wallet Transaction section */}
        <TransactionParentContainer>
{/* 3DF836 -transafer box bg */}
{/*  icon color 2ED72B */}
            <TransactionHeaderContainer>
            <TransactionHeaderTxt>Activities</TransactionHeaderTxt>
            <SlOptionsVertical size={18} />
            </TransactionHeaderContainer>
        
        {/* transaction boxes activities section  and also run a loop   */}
        {dummyData.map((data,index)=>(
             <TransactionBoxContainer>
             <BiTransferAlt fill="#2ED72B" size={25} />
             <TransactionParentStatusTxtContainer>
                 <TransactionMainStatusTxt>{data.transactionType}</TransactionMainStatusTxt>
                 <TransactionStatementStatusTxt>{data.statement}</TransactionStatementStatusTxt>
             </TransactionParentStatusTxtContainer>
         </TransactionBoxContainer>
        ))}
       

        </TransactionParentContainer>


        </Container>
    )
}

export default  WalletPage