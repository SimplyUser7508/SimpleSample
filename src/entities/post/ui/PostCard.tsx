import { Link, NavLink, useMatch } from 'react-router-dom';
import Button from '@shared/ui/Button/Button';
import { Trash, Pencil } from 'lucide-react';
import styles from './PostCard.module.css';
import type { PostInterface } from '../model/types';
import { useState } from 'react';
import { useDeletePostMutation, useEditPostMutation } from '../api/postsApi';

interface PostCardProps {
  post: PostInterface;
}

const PostCard = ({ post }: PostCardProps) => {
  const [deletePost, { isLoading }] = useDeletePostMutation();
  const [editPost, { isLoading: isEditing }] = useEditPostMutation();
  const [isEditingMode, setIsEditingMode] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [body, setBody] = useState(post.body);

  const handleSave: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation();
    editPost({ ...post, title, body });
    setIsEditingMode(false);
  };

  const handleTitleChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    setTitle(e.target.value);
  };

  const handleBodyChange: React.ChangeEventHandler<HTMLTextAreaElement> = (e) => {
    setBody(e.target.value);
  };

  const handleDelete: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation();
    deletePost({ id: post.id, userId: post.userId });
  };

  const handleEditMode: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    e.stopPropagation();
    setIsEditingMode(true);
  };

  const handleNavClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
    if (isEditingMode) {
      e.preventDefault();
    }
  };

  const isUsersPage = !!useMatch('/users/*');
  const isPostDetailsPage =
    !!useMatch('/posts/:postId') || !!useMatch('/users/:id/posts/:postId');


  const targetPath = isUsersPage
    ? `/users/${post.userId}/posts/${post.id}`
    : `/posts/${post.id}`;

  return (
    <div className={styles.postCard}>
      <NavLink
        to={targetPath}
        className={styles.detailsLink}
        onClick={handleNavClick}
      >
        <div className={styles.postContent}>
          <div className={styles.postHeader}>
            <img src={post.userAvatar} alt={post.userName} className={styles.postImage} />
            <Link to={`/users/${post.userId}/posts`} className={styles.postUserLink}>
              <p className={styles.postAuthor}>{post.userName}</p>
            </Link>
          </div>
          {isEditingMode ? (
            <>
              <input
                value={title}
                onChange={handleTitleChange}
                className={styles.input}
              />
              <textarea
                value={body}
                onChange={handleBodyChange}
                className={styles.textarea}
              />
            </>
          ) : (
            <>
              <strong>{post.id} - {title}</strong>
              <p>{body}</p>
            </>
          )}
        </div>
      </NavLink>
      {!isPostDetailsPage && (
        <div className={styles.buttonRow}>
          {isEditingMode ? (
            <Button
              variant="textBtn"
              onClick={handleSave}
              disabled={isEditing}
              className={styles.saveBtn}>
              Сохранить
            </Button>
          ) : (
            <>
              <span className={styles.deleteEditWrapper}>
                <Button
                  variant="iconBtn"
                  className={styles.cardButton}
                  onClick={handleDelete}
                  disabled={isLoading}
                >
                  <Trash size={19} strokeWidth={2} className={styles.iconButton} />
                </Button>
              </span>
              <span className={styles.deleteEditWrapper}>
                <Button
                  variant="iconBtn"
                  className={styles.cardButton}
                  onClick={handleEditMode}
                  disabled={isEditing}
                >
                  <Pencil size={19} strokeWidth={2} className={styles.iconButton} />
                </Button>
              </span>
            </>
          )}
        </div>
      )}
    </div >
  );
};

export default PostCard;
