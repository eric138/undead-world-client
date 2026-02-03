export const ConnectionState = ({ isConnected }) => {
    return (
        <p>{`Connection is ${isConnected ? 'online' : 'offline'}`}</p>
    );
};
