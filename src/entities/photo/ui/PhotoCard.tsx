import type { PhotoInterface } from '../model/type';
import styles from './PhotoCard.module.css';

interface PhotoCardProps {
    photo: PhotoInterface;
}

const PhotoCard = ({ photo }: PhotoCardProps) => {
    return (
        <div className={styles.photoCard}>
            <img 
                src={photo.thumbnailUrl} 
                alt={photo.title} 
                className={styles.photoThumbnail} 
                width={300}
                height={150} 
            />
            <div className={styles.photoInfo}>
                <p className={styles.photoId}>ID: {photo.id}</p>
            </div>
        </div>);
};

export default PhotoCard;
