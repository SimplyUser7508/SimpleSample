import { Link } from 'react-router-dom';
import type { AlbumInterface } from '../model/types';
import styles from './AlbumCard.module.css';

interface AlbumProps {
  album: AlbumInterface;
}

const AlbumCard = ({ album }: AlbumProps) => {
  return (
    <Link to={`/users/${album.userId}/albums/${album.id}/photos`} className={styles.albumLink}>
      <div className={styles.albumCard}>
          <p>{album.title}</p>
      </div>
    </Link>
  );
};

export default AlbumCard;
