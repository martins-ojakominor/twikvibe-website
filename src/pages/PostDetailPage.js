import styled from "styled-components";
import Posts from "../components/Posts";

const PostDetailContainer = styled.div`
    flex: 1;
`;
const PostDetailPage = () => {
  const dummyData=[{
    userName:"DebbyTheGirl",
    content:"Just checking out my ass,loremn ipt sun rgtkjh some daa krhhr you mmight like lorem ipsum ipt tohem doreh  it lol",
    timestamp: new Date().toISOString().slice(0,10),
    images: [
        'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
        'https://i.pinimg.com/564x/7e/c9/03/7ec903b3a86c80bc740ebfe18f181a5f.jpg',
        'https://i.pinimg.com/564x/2e/9d/07/2e9d07a6b225b7fe5422186ff63cc92c.jpg'
    ]
}]
    return (
      <>
      {/* render post component and pass data to component  */}
      <Posts post={dummyData}/>

      {/*  render post ccmments  */}
       <PostDetailContainer>

       </PostDetailContainer>
      </>
    )
}

export default PostDetailPage