import styled, { keyframes } from "styled-components";
import IconButton from "../components/IconButton";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import axios from "axios";
import { API_ROUTE } from "../utils/Api";
import { IoImages } from "react-icons/io5";
import gifIcon from "../assets/icons/gif_icon.png"
import { BsFiletypeGif } from "react-icons/bs";
import { refreshAccessToken } from "../utils/RefreshAccessToken";

const Container = styled.div`
    flex: 1;
`;
const PostContainer = styled.div`
    width: 500px;
    margin: auto;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;

    @media screen and (max-width: 600px){
        width: auto;
    }
`;
const Header = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
`;
const PostButtonsContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;
const PostButton = styled.div`
    color: var(--twikVibe-dark-text-color);
    background: var(--twikVibe-light-theme-bg-color);
    padding: 10px;
    border-radius: 5px;
    text-align: center;
    cursor: pointer;
    font-size: 15px;
    font-weight: 600;
`;
const TextAreaContainer = styled.div`
    display: flex;
`;
const TextArea = styled.textarea`
    width: 100%;
    font-size: 18px;
    color: var(--twikVibe-light-text-color);
    background: none;
    border: none;
    resize: none !important;
    draggable: false !important; 
    max-height: 100px;
    font-weight: 600;
`;
const ImageAndVideoIconsAndTextContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
`;
const ImageAndVideoIconsContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
`;
const ImageAndVideoIcon = styled.label`
    cursor: pointer;
`;
const ImageAndVideoFileSlect = styled.input`
    display: none;
`;
const DisappearingPostContainer = styled.div`
    color: var(--twikVibe-light-text-color);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`;
const DisappearingPostListContainer = styled.div`
    position: absolute;
    padding: 5px;
    border-radius: 10px;
    box-shadow: 0px 4px 15px rgba(0,0,0,0.1);
    // border: solid .2px var(--twikvibe-grey-color);
    background: var(--twikVibe-dark-grey-bg);
    width: 180px;
    top: 50px;
    right: 0px;
    z-index: 12;
`;
const DisappearingPostItem = styled.div`
    padding: 15px;
    border-radius: 10px;
    color: var(--twikVibe-light-text-color);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 15px;

    &:hover{
        background: var(--twikvibe-transparent-black-color);
    }
`;
const DisappearingPostButton = styled.div`
    background-color: var(--twikVibe-dark-grey-bg);
    color: var(--twikVibe-light-text-color);
    font-size: 15px;
`;
const FreeOrPaidCheck = styled.input``;
const FreeOrPaidText = styled.div`
    color: var(--twikVibe-light-text-color);
    font-size: 15px;
`;

const rotate=keyframes`
    from {
        transform:rotate(0deg);
    }
    to{
        transform:rotate(360deg)
    }
`;

const LoadingSpinnerElement=styled.div`
    padding:5px;
    background-color:transparent;
    border-radius:100px;
    width:4px;
    height:4px;
    border-style:solid;
    border-left-color:var(--twikVibe-dark-theme-bg-color);
    border-top-color:var(--twikVibe-dark-theme-bg-color);
    border-width:3px;
    border-right-color:rgba(214, 214, 212, 0.39);
    border-bottom-color:rgba(214, 214, 212, 0.39);
    transition:linear,500ms;
    animation:${rotate} 1s linear infinite;
    margin: auto;
`;



const Createpostpage = () => {

    const [loading, setLoading] = useState(false);
    const [postContent, setPostContent] = useState('');
    const [files, setFiles] = useState([]);

    const accessToken = localStorage.getItem('accessToken')
    const userName = localStorage.getItem('userName')


    const navigate = useNavigate()
    const textareaRef = useRef(null);


    const goBack=()=>{
        navigate(-1);
    }

    const handlePostContent=(e)=>{
        const value = e.target.value;

        setPostContent(value);

        const maxRows = 5;

        const textarea = textareaRef.current;

        textarea.style.height = "auto";

        // Calculate the number of rows based on the scrollHeight
        const rows = Math.min(textarea.scrollHeight / textarea.offsetHeight, maxRows);

        if (rows >= maxRows) {
            textarea.style.height = `${textarea.scrollHeight}px`;
            textarea.style.overflowY = "scroll"; // Enable scrolling after reaching max rows
        } else {
            textarea.style.height = `${textarea.scrollHeight}px`;
            textarea.style.overflowY = "hidden"; // Disable scrolling while growing
        }
    }

    const handleFileChange = (event) => {
        const selectedFiles = Array.from(event.target.files);
        const allowedTypes = ['image/jpeg', 'image/png', 'video/mp4', 'image/gif'];

        
        // Filter out invalid files
        const validFiles = selectedFiles.filter(file => 
            allowedTypes.includes(file.type)
        );

        // Check for invalid files
        if (validFiles.length !== selectedFiles.length) {
            alert('Some files are invalid. Please upload only .mp4, .jpg, or .png files.');
        }

        setFiles(validFiles); // Store valid files
    };


    const createPost = async (e) => {
        e.preventDefault();
        setLoading(true)

        if(!files && !postContent){
            return;
        }
    
        const formData = new FormData();
        formData.append('content', postContent); // Append text content
    
        // Append multiple images
        if (files && files.length > 0) {
            for (let i = 0; i < files.length; i++) {
                formData.append('files', files[i]); // Append images as 'files'
            }
        }

        // check length of files not more than 4
        if(files && files.length > 4){
            console.log('not more than 4 files')
            return
        }

    
        try {
            const response = await axios.post(`${API_ROUTE}createPost`, 
                formData, 
                {
                    headers: {
                        Authorization: accessToken, 
                        // "Content-Type": "multipart/form-data" 
                    }
                }
            );

            setLoading(false)

            navigate('/')
    
            console.log('Post created:', response.data); // Handle success response
        } catch (error) {

            if(error.status === 403){
                const { accessToken } = await refreshAccessToken();

                if(accessToken){
                    const response = await axios.post(`${API_ROUTE}createPost`, 
                        formData, 
                        {
                            headers: {
                                Authorization: accessToken, 
                                // "Content-Type": "multipart/form-data" 
                            }
                        }
                    );
                    setLoading(false)
                    navigate('/')
            
                    console.log('Post created:', response.data); 
                }
            }else{
                console.error('Error creating post:', error.response.data.error || error.response.data.meaasge); // Handle errors
                setLoading(false)
            }
        }
    };
    

    

    return (
        <Container>
            <PostContainer>
                <Header>
                    <IconButton onClick={goBack} icon={<FaArrowLeftLong />}/>

                    <PostButtonsContainer>
                        
                    </PostButtonsContainer>
                </Header>

                <TextAreaContainer>
                    <TextArea rows={6} ref={textareaRef} onChange={(e)=>handlePostContent(e)} value={postContent} placeholder={`What do you have in mind, @${userName}?`}/>
                </TextAreaContainer>

                <ImageAndVideoIconsAndTextContainer>

                    <ImageAndVideoIconsContainer>
                        <ImageAndVideoIcon>
                            <IoImages color="var(--twikvibe-grey-color)" size={25} />
                            <ImageAndVideoFileSlect type="file" accept=".mp4, .jpg, .jpeg, .png, .gif" multiple onChange={handleFileChange}/>
                        </ImageAndVideoIcon>

                        <ImageAndVideoIcon>
                            <div style={{background: 'var(--twikVibe-brand-color)', color: 'var(--twikvibe-white-color)', borderRadius: '10px', padding:'5px', fontWeight: '600',}}>GIF</div>
                            <ImageAndVideoFileSlect type="file" accept=".gif" multiple onChange={handleFileChange}/>
                        </ImageAndVideoIcon>

                        
                    </ImageAndVideoIconsContainer>
                    

                    <DisappearingPostContainer>
                        
                    </DisappearingPostContainer>

                </ImageAndVideoIconsAndTextContainer>
                
                {loading
                ?<PostButton style={{cursor: 'not-allowed'}}><LoadingSpinnerElement/></PostButton>
                :<PostButton onClick={createPost}>Post</PostButton>}
            </PostContainer>
        </Container>
    )
}

export default Createpostpage