const UserCard = ({name, email, picture}) => 
{
    return (
        <div>
            <p>{picture.large} alt={`${name.first}  ${name.last}`}</p>
            <h2>{name.title} {name.first} {name.last}</h2>
            <p>{email}</p>

        </div>
        );
};

export default UserCard;