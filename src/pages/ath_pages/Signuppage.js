import axios from "axios";
import { useEffect, useState } from "react";
import styled from "styled-components";
import { API_ROUTE } from "../../utils/Api";
import { Link, useNavigate } from "react-router-dom";
import blackBackgroundImage from "../../assets/loaders/blackdesign.png";
import whiteBackgroundImage from "../../assets/loaders/whitedesign.png";
import GoogleIcon from "../../assets/icons/google-icon.svg";
import { TiWarningOutline } from "react-icons/ti";
import { FaAngleLeft } from "react-icons/fa6";
import { jwtDecode } from "jwt-decode";


const Container = styled.div`
    // background-image: ${({ theme }) => (theme === 'dark' ? `url(${blackBackgroundImage})` : `url(${blackBackgroundImage})`)};
    background-size: cover; 
    background-position: center; 
    // width: 100vw;
    height: 100vh; 
    display: flex;
    justify-content: center;
    align-items: center;
    // padding: 20px;
    flex: 1;

    @media screen and (max-width: 500px){
        background-image: none;
        height: auto; 
        position: absolute;
        bottom: 0;
        top: 0;
        right: 0;
        left: 0;
    }

    @media screen and (max-height: 400px){
        height: auto; 
    }
`;
const InnerContainer = styled.div`
    width: 350px;
    display: flex;
    flex-direction: column;
    gap: 20px;

    @media screen and (max-width: 500px){
        width: 90%;

    }
`;
const LogoContainer = styled.div``;
const Logo = styled.img``;
const WelcomeText = styled.h1`
    font-weight: 600;
    font-size: 18px;
    text-align: center;
    color: var(--twikVibe-light-text-color);
`;
const FormContainer = styled.form`
    display: flex;
    flex-direction: column;
    gap: 10px;
`;
const InputContainer = styled.label`
    display: flex;
    padding: 8px;
    background-color: var(--twikVibe-dark-grey-bg);
    border-radius: 5px;
    border: 2px solid var(--twikVibe-dark-grey-bg);
    align-items: center;
    gap: 5px;
    justify-content: space-between;

    &:focus-within{
        border: 2px solid var(--twikVibe-brand-color);
    }
`;
const Input = styled.input`
    flex: 1;
    width: 100%:
    font-size: 16px;
    background: none;
    border: none;
    padding: 5px;
    color: var(--twikVibe-light-text-color);
    font-weight: 600;
`;

const SignupButton = styled.button`
    width: 100%;
    padding: 15px;
    // background: var(--twikVibe-brand-color);
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 600;
    color: var(--twikvibe-white-color);
`;
const LoginText = styled.div`
    font-size: 13px;
    color: var(--twikVibe-light-text-color);
    font-weight: 600;
    text-align: center;
`;

const CustomGoogleSignIn = styled.div`
    color: var(--twikVibe-dark-text-color);
    font-size: 13px;
    font-weight: 600;
    background: var( --twikVibe-light-theme-bg-color);
    text-align: center;
    padding: 15px;
    border-radius: 5px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 20px;
    justify-content: center;
`;

const GoogleIconCon = styled.div`
    width: 15px;
    height: 15px;
`;

const GoogleImage = styled.img`
    width: 100%;
    height: 100%;
`;

const OrSection = styled.div`
    display: flex;
    gap: 10px;
    color: var(--twikvibe-grey-color);
    align-items: center;
    padding: 0px 10px;
`;

const OrLine = styled.div`
    height: 1px;
    flex: 1;
    background: #5c5c5c;
`;
const ErrorContainer = styled.div`
    color:var(--twikvibe-white-color);
    background: var(--twikVibe-red-danger-zone-bg-color);
    padding: 10px;
    border-radius: 5px;
    font-size: 14px;
    display: flex;
    align-items: center;
    gap: 10px;
`;
const BackButton = styled.div`
    padding: 15px;
    display: flex;
    border-radius: 5px;
    align-items: center;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    color: var(--twikvibe-grey-color);
    text-align: center;
    justify-content: center;
    transition: .3s ease-in-out;
    gap: 1px;

    &:hover{
        gap: 5px;
        background: var(--twikVibe-dark-grey-bg);
    }
`;


function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isUsernameValid(username) {
    const regex = /^[a-zA-Z_]{4,20}$/;
    return regex.test(username);
}

const Signuppage = ({ setShowHeader }) => {
    // sections
    const [firstSection, setFirstSection] = useState(true);
    const [secondSection, setSecondSection] = useState(false);
    const [thirdSection, setThirdSection] = useState(false);


    const [email, setEmail] = useState('')
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [userName, setUserName] = useState('')
    const [gender, setGender] = useState('')
    const [password, setPassword] = useState('')

    const [confirmPassword, setConfirmPassword] = useState('')

    const [error, setError] = useState('')
    const [emailError, setEmailError] = useState('')
    const [userNameError, setUserNameError] = useState('')
    const [passwordError, setPasswordError] = useState('')

    const [loading, setLoading] = useState(false)

    const [isGoogleSignUp, setIsGoogleSignUp] = useState('')


    const [passwordHide, setPasswordHide] = useState(true)
    const [confirmPasswordHide, setConfirmPasswordHide] = useState(true)

    useEffect(()=>{
        setShowHeader(false);
    },[setShowHeader])

    const navigate = useNavigate();

    const onEmailChange = (data)=>{
        const value = data.target.value;

        setEmail(value);

        if(!isValidEmail(value)){
            setEmailError('Enter a valid email');
        }else{
            setEmailError('');
        }
    }

    const onUsernameChange = (data)=>{
        const value = data.target.value;

        setUserName(value);

        if(!isUsernameValid(value)){
            setUserNameError('Enter a valid username');
        }else{
            setUserNameError('');
        }
    }

    const signUp = async(e) =>{
        e.preventDefault();

        setLoading(true)

        setError('')
        setEmailError('')
        setPasswordError('')

        try {

            // check if there's data
            if(!email) {
                setError('Email is required');
                setLoading(false)
                return;
            }

            if(!firstName) {
                setError('First name is required');
                setLoading(false)
                return;
            }

            if(!lastName) {
                setError('Last name is required');
                setLoading(false)
                return;
            }

            if(!gender) {
                setError('Gender is required');
                setLoading(false)
                return;
            }

            if(!password) {
                setError('Password is required');
                setLoading(false)
                return;
            }

            if(!confirmPassword) {
                setError('Confirm password is required');
                setLoading(false)
                return;
            }

            if(!isValidEmail(email)) {
                setEmailError('Enter a valid email');
                setLoading(false)
                return;
            }

            if(password!==confirmPassword) {
                setPasswordError('Passwords must match');
                setLoading(false)
                return;
            }

            if(!userName) {
                setPasswordError('Username is required');
                setLoading(false)
                return;
            }

            if(!isUsernameValid(userName)) {
                setUserNameError('Enter a valid username');
                setLoading(false)
                return;
            }
            

            const response = await axios.post(`${API_ROUTE}signUp`,{
                email,
                userName,
                firstName,
                lastName,
                gender,
                password,
                isGoogleSignUp
            });

            const { accessToken, refreshToken } = response.data;

            const user = jwtDecode(accessToken);
            // save data to loacl storage
            localStorage.setItem('accessToken', accessToken)
            localStorage.setItem('refreshToken', refreshToken)
            localStorage.setItem('userId', user.userId)
            localStorage.setItem('userName', user.userName)

            // navigate to home page
            navigate('/activate-email')
            setLoading(false)
        } catch (error) {
            // check for error
            setError(error.response.data.error)
            setLoading(false)
        }
    }



    const checkEmailExists = async(e)=>{
        e.preventDefault()
        setError('');
        setEmailError('');
        setUserNameError('');
        setPasswordError('');

        setLoading(true);
        if(!email) {
            setError('Email is required');
            setLoading(false)
            return;
        }

        if(!isValidEmail(email)) {
            setEmailError('Enter a valid email');
            setLoading(false)
            return;
        }
        try {
            const response = await axios.post(`${API_ROUTE}checkEmailExists`,{
                email
            })

            if(response.status===200){
                console.log('email okay')
            }

            setFirstSection(false);
            setSecondSection(true);
            setThirdSection(false);
            setLoading(false)
        } catch (error) {
            if(error.response.status===400){
                setEmailError(error.response.data.error);
            }else{
                console.log(error.response.data.error)
            }
            setLoading(false)
        }
    }

    const checkPassword = (e)=>{
        e.preventDefault()
        setError('');
        setEmailError('');
        setUserNameError('');
        setPasswordError('');

        if(!password){
            setPasswordError('Passwords must match');
            return ;
        }

        if(password!==confirmPassword) {
            setPasswordError('Passwords must match');
            setLoading(false)
        }else{
            setFirstSection(false);
            setSecondSection(false);
            setThirdSection(true);
        }

    }

    const checkUsernameExists = async(e)=>{
        e.preventDefault()
        setLoading(true);
        setError('');
        setEmailError('');
        setUserNameError('');
        setPasswordError('');

        if(!userName) {
            setUserNameError('Username is required');
            setLoading(false)
            return;
        }

        if(!isUsernameValid(userName)) {
            setUserNameError('Enter a valid username');
            setLoading(false)
            return;
        }
        
        try {
            const response = await axios.post(`${API_ROUTE}checkUsernameExists`,{
                userName
            })

            if(response.status===200){
                console.log('username okay')
            }

            // setLoading(false)
            signUp(e);

          
        } catch (error) {
            if(error.response.status===400){
                setError(error.response.data.error)
            }else{
                console.log(error.response.data.error)
            }
            setLoading(false)
        }
    } 
    return (
        <Container>

            <InnerContainer>
                <WelcomeText>Find, Observe, Smatch and Vibe.</WelcomeText>
                    {error&&<ErrorContainer><TiWarningOutline />{error}</ErrorContainer>}

                    {firstSection&&!secondSection&&!thirdSection
                    ?<>
                        <FormContainer onSubmit={checkEmailExists}>
                            <InputContainer>
                                <Input disabled={loading} value={email} onChange={(e)=>onEmailChange(e)} placeholder="Email address"/>
                            </InputContainer>

                            {emailError&&<ErrorContainer>{emailError}</ErrorContainer>}

                            <InputContainer>
                                <Input disabled={loading} value={firstName} onChange={(e)=>setFirstName(e.target.value)} placeholder="First name"/>
                            </InputContainer>

                            <InputContainer>
                                <Input disabled={loading} value={lastName} onChange={(e)=>setLastName(e.target.value)} placeholder="Last name"/>
                            </InputContainer>

                            <SignupButton type="submit" style={{background: 'var(--twikVibe-brand-color)'}} disabled={loading} onClick={checkEmailExists}>Continue</SignupButton>
                        </FormContainer>
                    </>
                    :!firstSection&&secondSection&&!thirdSection
                    ?<>
                        <FormContainer onSubmit={checkPassword}>

                            <InputContainer>
                                <Input disabled={loading} value={gender} onChange={(e)=>setGender(e.target.value)} placeholder="Gender"/>
                            </InputContainer>

                            <InputContainer>
                                <Input type={passwordHide?"password":"text"} disabled={loading} value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password"/>
                                <div onClick={()=>setPasswordHide(prev=>!prev)}>{passwordHide?'show':'hide'}</div>
                            </InputContainer>

                            <InputContainer>
                                <Input type={confirmPasswordHide?"password":"text"} disabled={loading} value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} placeholder="Confirm password"/>
                                <div onClick={()=>setConfirmPasswordHide(prev=>!prev)}>{confirmPasswordHide?'show':'hide'}</div>
                            </InputContainer>

                            {passwordError&&<ErrorContainer>{passwordError}</ErrorContainer>}

                            <SignupButton type="submit" style={{background: 'var(--twikVibe-brand-color)'}} disabled={loading} onClick={checkPassword}>Continue</SignupButton>

                            <BackButton onClick={()=>{
                                setFirstSection(true);
                                setSecondSection(false);
                                setThirdSection(false);
                            }}><FaAngleLeft /> Back</BackButton>

                        </FormContainer>
                    
                    </>
                    :!firstSection&&!secondSection&&thirdSection
                    ?<>
                        <FormContainer onSubmit={checkUsernameExists}>
                            <InputContainer>
                                <Input disabled={loading} value={userName} onChange={(e)=>onUsernameChange(e)} placeholder="Username"/>
                            </InputContainer>

                            {userNameError&&<ErrorContainer>{userNameError}</ErrorContainer>}

                            {loading
                            ?<SignupButton style={{background: 'var(--twikVibe-darker-brand-color)', cursor:'not-allowed'}} disabled={loading}>Loading...</SignupButton>
                            :<SignupButton style={{background: 'var(--twikVibe-brand-color)'}} disabled={loading} type="submit" onClick={checkUsernameExists}>Sign Up</SignupButton>}

                            <BackButton onClick={()=>{
                                setFirstSection(false);
                                setSecondSection(true);
                                setThirdSection(false);
                            }}><FaAngleLeft /> Back</BackButton>
                        </FormContainer>
                    </>:null}

                    

                    {/* {userNameError&&<div>User name must only contain letters and number, no white spaces, no special characters except underscores, more than three letters and not more than 20 ltters</div>} */}
                    

                <OrSection>
                    <OrLine/>
                    or
                    <OrLine/>
                </OrSection>

                <CustomGoogleSignIn ><GoogleIconCon><GoogleImage src={GoogleIcon}/></GoogleIconCon>Sign Up with Google</CustomGoogleSignIn>


                <LoginText>Already have an account? <Link className="transparent_click" style={{color:' var(--twikVibe-brand-color)'}} to='/login'>Login</Link></LoginText>

            </InnerContainer>

            
        </Container>
    )
}

export default Signuppage