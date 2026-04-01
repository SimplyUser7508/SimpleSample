import { useParams } from 'react-router-dom';
import { useGetAlbumsQuery } from '@entities/album/api/albumsApi';
import ItemList from '@shared/ui/ItemList/ItemList';
import AlbumCard from '@entities/album/ui/AlbumCard';
import styles from './UserPage.module.css';

const UserAlbumsPage = () => {
  const { id } = useParams();
  const { data: albums=[] } = useGetAlbumsQuery(Number(id));
  return (
    <div className={styles.userAlbumsPage}>
      <ItemList 
        items={albums}
        keyExtractor={(album) => album.id}
        renderItem={(album) => <AlbumCard key={album.id} album={album} />}
      />
    </div>
  );
};

export default UserAlbumsPage;
