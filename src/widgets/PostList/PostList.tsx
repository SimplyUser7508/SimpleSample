import { useMemo, useState, useCallback } from 'react';
import PostCard from '@entities/post/ui/PostCard';
import styles from './PostList.module.css';
import PostLengthFilter from '@features/PostLengthFilter/ui/PostLengthFilter';
import type { PostInterface } from '@entities/post/model/types';
import { filterByLength } from '@features/PostLengthFilter/lib/filterByLength';
import CreatePost from './ui/CreatePost';

interface PostListProps {
  posts: PostInterface[];
}

const PostList = ({ posts }: PostListProps) => {
  const [sortEnabled, setSortEnabled] = useState<boolean>(false);
  const [sortDesc, setSortDesc] = useState<boolean>(false);

  const filteredPosts = useMemo<PostInterface[]>(() => {
    if (!sortEnabled) return posts;
    return filterByLength({ entitys: posts, sortDesc });
  }, [posts, sortEnabled, sortDesc]);

  const handleFilter: React.MouseEventHandler<HTMLButtonElement> = useCallback(() => {
    if (!sortEnabled) {
      setSortEnabled(true);
      setSortDesc(true);
    } else {
      setSortDesc(prev => !prev);
    }
  }, [sortEnabled]);


  return (
    <div className={styles.postList}>
      <CreatePost />
      <PostLengthFilter
        sortEnabled={sortEnabled}
        sortDesc={sortDesc}
        onFilter={handleFilter}
      />
      {filteredPosts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostList;
