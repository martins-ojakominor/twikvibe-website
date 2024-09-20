import axios from "axios";
import { useState } from "react";
import styled from "styled-components";
import { API_ROUTE } from "../../utils/Api";
import { Link, useNavigate } from "react-router-dom";

const Container = styled.div``;
const InnerContainer = styled.div``;
const FormContainer = styled.form``;
const InputContainer = styled.div`
    display: flex;
`;
const Input = styled.input`
    flex: 1;
`;
const SignupButton = styled.button``;
const LoginText = styled.h4``;
const ErrorContainer = styled.h4``;

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isUsernameValid(username) {
    const regex = /^[a-zA-Z_]{4,20}$/;
    return regex.test(username);
}

const Signuppage = () => {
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
                firstName,
                lastName,
                gender,
                password,
                isGoogleSignUp
            });

            const { accessToken, refreshToken } = response.data;
            // save data to loacl storage
            localStorage.setItem('accessToken', accessToken)
            localStorage.setItem('refreshToken', refreshToken)

            // navigate to home page
            navigate('/activate-email')
            setLoading(false)
        } catch (error) {
            // check for error
            setError(error.response.data.error)
            setLoading(false)
        }
    }

    const checkUsernameExists = async()=>{
        setLoading(true);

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
        
        try {
            const response = await axios.post(`${API_ROUTE}checkUsernameExists`,{
                userName
            })

            if(response.status===200){
                console.log('username okay')
            }

            setLoading(false)
        } catch (error) {
            if(error.response.status===400){
                console.log(error.response.data.error)
            }else{
                console.log(error.response.data.error)
            }
            setLoading(false)
        }
    }

    const checkEmailExists = async()=>{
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

            setLoading(false)
        } catch (error) {
            if(error.response.status===400){
                console.log(error.response.data.error)
            }else{
                console.log(error.response.data.error)
            }
            setLoading(false)
        }
    }

    
    return (
        <Container>

            {error}<br/><br/>

            {userNameError&&<div>User name must only contain letters and number, no white spaces, no special characters except underscores, more than three letters and not more than 20 ltters</div>}

            {loading?'loading...':''}
            <InnerContainer>
                <FormContainer onSubmit={signUp}>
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

                    <InputContainer>
                        <Input disabled={loading} value={gender} onChange={(e)=>setGender(e.target.value)} placeholder="Gender"/>
                    </InputContainer>

                    <InputContainer>
                        <Input disabled={loading} value={userName} onChange={(e)=>onUsernameChange(e)} placeholder="Username"/>
                    </InputContainer>

                    <InputContainer>
                        <Input type={passwordHide?"password":"text"} disabled={loading} value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password"/>
                        <div onClick={()=>setPasswordHide(prev=>!prev)}>{passwordHide?'show':'hide'}</div>
                    </InputContainer>

                    <InputContainer>
                        <Input type={confirmPasswordHide?"password":"text"} disabled={loading} value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} placeholder="Confirm password"/>
                        <div onClick={()=>setConfirmPasswordHide(prev=>!prev)}>{confirmPasswordHide?'show':'hide'}</div>
                    </InputContainer>

                    {passwordError&&<ErrorContainer>Passwords must match</ErrorContainer>}

                    <SignupButton disabled={loading} type="submit"onClick={signUp}>Sign Up</SignupButton>

                </FormContainer>

                <LoginText>Already have an account, <Link to='/login'>Login</Link></LoginText>

            </InnerContainer>

            
        </Container>
    )
}

export default Signuppage