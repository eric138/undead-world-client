import { useState } from 'react';
import { socket } from '../socket.js';

export const MyForm = () => {
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        socket.timeout(5000).emit('create-something', inputValue, () => {
            setInputValue('');
            setIsLoading(false);
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" disabled={isLoading}>Submit</button>
        </form>
    );
};
