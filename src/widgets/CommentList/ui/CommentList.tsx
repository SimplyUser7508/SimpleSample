import { useMemo } from "react";
import type { CommentInterface } from "@entities/comment/model/types";
import CommentCard from "@entities/comment/ui/CommentCard";
import styles from './CommentList.module.css';

interface CommentListProps {
  comments: CommentInterface[];
  postId: number;
}

const CommentList = ({ comments, postId }: CommentListProps) => {
  if (comments.length === 0) return null;
  const postComments = useMemo(() => {
    return comments.filter(c => c.postId === postId);
  }, [comments, postId]);

  return (
    <div className={styles.commentList}>
      {postComments.map((comment) => (
        <CommentCard key={comment.id} comments={comment} />
      ))}
    </div>
  );
};

export default CommentList;
