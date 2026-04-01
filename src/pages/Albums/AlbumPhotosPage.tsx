import { useParams } from 'react-router-dom';
import { useGetPhotosQuery } from '@entities/photo/api/photosApi';
import withLoading from '@shared/lib/hoc/withLoading';
import ItemList,{ type ItemListProps } from '@shared/ui/ItemList/ItemList';
import type { PhotoInterface } from '@entities/photo/model/type';
import PhotoCard from '@entities/photo/ui/PhotoCard';
import styles from './AlbumPhotosPage.module.css';

const PhotoListWithLoading = withLoading<ItemListProps<PhotoInterface>>(ItemList);

const AlbumPhotosPage = () => {
  const { albumId } = useParams();
  const { data: photos=[], isLoading } = useGetPhotosQuery(Number(albumId));
  return (
    <div className={styles.albumPhotosPage}>
        <PhotoListWithLoading
          items={photos}
          keyExtractor={(photo) => photo.id}
          renderItem={(photo) => <PhotoCard photo={photo} key={photo.id} />}
          isLoading={isLoading}
        />
    </div>
  );
};

export default AlbumPhotosPage;
