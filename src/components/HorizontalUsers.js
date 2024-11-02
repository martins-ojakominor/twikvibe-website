import styled from "styled-components";

const Container = styled.div`
    padding: 10px;
`;

const Title = styled.h1`
    font-size: 15px;
`;

const UsersContainer = styled.div`
    display: flex;
    overflow-x: auto;
`;

const UserItem = styled.div`
    flex-shrink: 0;
`;

const HorizontalUsers = ({users, setUsers, title}) => {


    // check if there are no users in the array and return nothing
    if(!users){
        return 
    }


    return (
        <Container>
            <Title>{title}</Title>
            <UsersContainer>
                {users.map((user, index)=>(
                    <UserItem key={index}>
                        
                    </UserItem>
                ))}
            </UsersContainer>
        </Container>
    )
}

export default HorizontalUsers