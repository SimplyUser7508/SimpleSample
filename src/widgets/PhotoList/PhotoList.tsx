import styles from './PhotoList.module.css';
import PhotoCard from '@entities/photo/ui/PhotoCard';
import type { PhotoInterface } from '@entities/photo/model/type';

interface PhotoListProps {
    photos: PhotoInterface[];
}

const PhotoList = ({ photos }: PhotoListProps) => {
    return (
        <div className={styles.photoList}>
            {photos.map((photo) => (
                <PhotoCard key={photo.id} photo={photo} />
            ))}
        </div>
    );
};

export default PhotoList;
