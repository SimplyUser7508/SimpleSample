import styles from './PostsPage.module.css';
import withLoading from '@shared/lib/hoc/withLoading';
import { useGetPostsQuery } from '@entities/post/api/postsApi';
import ItemList, { type ItemListProps } from '@shared/ui/ItemList/ItemList';
import PostCard from '@entities/post/ui/PostCard';
import type { PostInterface } from '@entities/post/model/types';
import CreatePost from '@widgets/PostList/ui/CreatePost';

const PostListWithLoading = withLoading<ItemListProps<PostInterface>>(ItemList);

const PostsPage = () => {
    const { data: posts = [], isLoading } = useGetPostsQuery();

    return (
        <div className={styles.postsPage}>
            <div className={styles.postsWrapper}>
                <div className={styles.createBtn}>
                    {!isLoading && <CreatePost />}
                </div>
                <PostListWithLoading
                    items={posts}
                    keyExtractor={(post) => post.id}
                    renderItem={(post) => <PostCard post={post} key={post.id} />}
                    isLoading={isLoading}
                />
            </div>
        </div>
    );
};

export default PostsPage;
