import { socket } from '../socket.js';

export const ConnectionManager = () => {
    const handleConnect = () => {
        socket.connect();
    };

    const handleDisconnect = () => {
        socket.disconnect();
    };

    return (
        <div>
            <button onClick={handleConnect}>Connect</button>
            <button onClick={handleDisconnect}>Disconnect</button>
        </div>
    );
};
