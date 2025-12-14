import { use, useEffect, useState } from 'react';
import axios from 'axios';

export default function AsyncAxiosExample() {
    const [photos, setPhotos] = useState([]);

    useEffect(() => {
        const loadPhotos = async () => {
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/photos');
                setPhotos(response.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
};
        loadPhotos();
    }, []);
    
    return (
        <>
        <h2> Photos </h2>
        {photos.slice(0,5).map(p => (
            <img key ={p.id} src={p.thumbnailUrl} />
        ))}
        </>
    )
}