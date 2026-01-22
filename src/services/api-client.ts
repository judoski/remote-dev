import { BASE_API_URL } from '../lib/constants';
import { TJobItemExpanded } from '../lib/types';

type TJobItemApiResponse = {
    jobItem: TJobItemExpanded;
};

// type TErrorApiResponse = {
//     description?: string;
// };

export const fetchJobItem = async (id: number) => {
    const response = await fetch(`${BASE_API_URL}/${id}`);

    // if (!response.ok) {
    //     const errorData: TErrorApiResponse = await response.json();
    //     throw new Error(errorData.description);
    // }

    const data: TJobItemApiResponse = await response.json();
    return data.jobItem;
};
