import styles from './PostDetailsPage.module.css';
import { NavLink, useParams } from 'react-router-dom';
import { useGetCommentsQuery } from '../../../entities/comment/api/commentsApi';
import PostCard from '../../../entities/post/ui/PostCard';
import { useGetPostQuery } from '../../../entities/post/api/postsApi';
import ItemList from '@shared/ui/ItemList/ItemList';
import CommentCard from '@entities/comment/ui/CommentCard';
import Button from '@shared/ui/Button/Button';

const PostDetailsPage = () => {
  const { postId } = useParams();
  const { data: comments = [], isLoading } = useGetCommentsQuery(Number(postId));
  const { data: post } = useGetPostQuery(Number(postId));

  if (!post) return null;

  return (
    <div className={styles.postDetailsPage}>
      {
        !isLoading &&
        <div>
          <PostCard post={post} />
          <hr />
          <div className={styles.commentsList}>
            <ItemList
              items={comments}
              keyExtractor={(comment) => comment.id}
              renderItem={(comment) => <CommentCard comments={comment} key={comment.id} />}
            />
          </div>
          <div className={styles.buttonWrapper}>
            <NavLink to={`/posts`}>
              <Button
                variant="textBtn"
                className={styles.postsBtn}
              >
                All Posts
              </Button>
            </NavLink>
          </div>
        </div>
      }
    </div>
  );
};

export default PostDetailsPage;
