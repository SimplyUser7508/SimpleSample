import { useState, useEffect } from 'react';
import type { PostInterface } from '@entities/post/model/types';

type UsePostsParams = `?userId=${string}` | '';

export const usePosts = (params: UsePostsParams) => {
  const [posts, setPosts] = useState<PostInterface[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [postsRes, usersRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/posts${params}`),
          fetch('https://jsonplaceholder.typicode.com/users')
        ]);

        const postsData = await postsRes.json();
        const usersData = await usersRes.json();
        
        const mergedPosts: PostInterface[] = postsData.map((post: any) => {
          const user = usersData.find((u: any) => u.id === post.userId);
          return {
            ...post,
            userName: user?.name || 'Unknown',
            userAvatar: `https://avatar.iran.liara.run/public/${user.id}`
          };
        });

        setPosts(mergedPosts);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { posts, loading};
};
