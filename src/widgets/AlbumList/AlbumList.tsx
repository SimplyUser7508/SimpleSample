import type { AlbumInterface } from '@entities/album/model/types';
import AlbumCard from '@entities/album/ui/AlbumCard';
import styles from './AlbumList.module.css';

const AlbumList = ({ albums }: { albums: AlbumInterface[]}) => {
  return (
    <div className={styles.albumList}>
        {albums.map(album => (<AlbumCard key={album.id} album={album}></AlbumCard>))}
    </div>
  );
};

export default AlbumList;
