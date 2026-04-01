import { useParams } from "react-router-dom";
import withLoading from "@shared/lib/hoc/withLoading";
import styles from './UserPage.module.css';
import { useGetPostsQuery } from "@entities/post/api/postsApi";
import type { ItemListProps } from "@shared/ui/ItemList/ItemList";
import type { PostInterface } from "@entities/post/model/types";
import ItemList from "@shared/ui/ItemList/ItemList";
import PostCard from "@entities/post/ui/PostCard";
import CreatePost from "@widgets/PostList/ui/CreatePost";

const PostListWithLoading = withLoading<ItemListProps<PostInterface>>(ItemList);

const UserPostsPage = () => {
  const { id } = useParams();
  if (Number.isNaN(id)) return null;
  const { data: posts = [], isLoading } = useGetPostsQuery({ userId: Number(id) });

  return (
    <div className={styles.userPostsPage}>
      {!isLoading && <CreatePost />}
      <PostListWithLoading
        items={posts}
        keyExtractor={(post) => post.id}
        renderItem={(post) => <PostCard post={post} key={post.id} />}
        isLoading={isLoading}
      />
    </div>
  );
};

export default UserPostsPage;
