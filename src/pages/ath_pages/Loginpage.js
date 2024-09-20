import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"
import { API_ROUTE } from "../../utils/Api";
import styled from "styled-components";

const Container = styled.div``;
const InnerContainer = styled.div``;
const FormContainer = styled.form``;
const InputContainer = styled.div`
    display: flex;
`;
const Input = styled.input`
    flex: 1;
`;
const LoginButton = styled.button``;
const SignupText = styled.h4``;

// use the email validator to confirm if the login data is an email or regular text
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

const Loginpage = () => {
    // login type
    const [isGoogleLogin, setIsGoogleLogin] = useState(false);
    const [isUserNameLogin, setIsUserNameLogin] = useState(false);
    const [isEmailLogin, setIsEmailLogin] = useState(false);


    // login values
    const [loginData, setLoginData] = useState('');
    const [password, setPassword] = useState('');

    // error states
    const [error, setError] = useState('');
    

    // loading state
    const [loading, setLoading] = useState(false);

    const [passwordHide, setPasswordHide] = useState(true)


    const navigate = useNavigate();

    const onLoginDataChange = (data) => {
        const value = data.target.value;

        // set the login data to the input value initially
        setLoginData(value);

        // check if the email checker returns a true or false state
        if(value){
            if(isValidEmail(value)){
                // yes its an email
                setIsEmailLogin(true)
                setIsUserNameLogin(false);
                setIsGoogleLogin(false)
            }else if(!isValidEmail(value)){
                // no its not an email, which means its a username
                setIsEmailLogin(false)
                setIsUserNameLogin(true);
                setIsGoogleLogin(false)
            }
        }else{
            // there no login data value, set it all to false
            setIsEmailLogin(false)
            setIsUserNameLogin(false);
            setIsGoogleLogin(false)
        }
    }

    const onPasswordChange = (data) => {
        const value = data.target.value;
        setPassword(value)
    }

    const login = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('')

        try {
            // check if there's data
            if(!loginData) {
                setError('Please enter your email or username');
                setLoading(false)
                return;
            }

            if(!password) {
                setError('Please enter your password');
                setLoading(false)
                return;
            }
            
            // send the data
            const response = await axios.post(`${API_ROUTE}login`,{
                loginData,
                password,
                isGoogleLogin,
                isUserNameLogin,
                isEmailLogin
            })

            const { accessToken, refreshToken } = response.data;



            // set access refresh tokens to local storage
            localStorage.setItem('accessToken', accessToken)
            localStorage.setItem('refreshToken', refreshToken)

            // check if the user email is activated and navigate the user to the homepage
            const {emailActivated} = await checkIfUserEmailIsActivated(accessToken);


            if(emailActivated){
                navigate('/');
            }else{
                navigate(`/activate-email`);
            }
            setLoading(false)

        } catch (error) {
            setError(error.response.data.error);
            setLoading(false)
        }
    }

    const checkIfUserEmailIsActivated =async(accessToken)=>{
        try {
            const response = await axios.post(`${API_ROUTE}getUser`,{
                accessToken
            })

            const emailActivated = response.data.emailActivated


            return {emailActivated};
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Container>

            {error}<br/><br/>

            {loading?'loading...':''}

            <InnerContainer>
                <FormContainer onSubmit={login}>
                    <InputContainer>
                        <Input disabled={loading} value={loginData} onChange={(e)=>onLoginDataChange(e)} placeholder="Username or email address"/>
                    </InputContainer>

                    <InputContainer>
                        <Input type={passwordHide?"password":"text"} disabled={loading} value={password} onChange={(e)=>onPasswordChange(e)} placeholder="Password"/>
                        <div onClick={()=>setPasswordHide(prev=>!prev)}>{passwordHide?'show':'hide'}</div>
                    </InputContainer>

                    <LoginButton disabled={loading} type="submit" onClick={login}>Login</LoginButton>
                </FormContainer>

                <SignupText>Don't have an account, <Link to='/signup'>Sign Up</Link></SignupText>

            </InnerContainer>
            
        </Container>
    )
}

export default Loginpage