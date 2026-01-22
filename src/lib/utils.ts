import toast from 'react-hot-toast';

export const handleError = (error: Error) => {
    toast.error(error.message);
};
