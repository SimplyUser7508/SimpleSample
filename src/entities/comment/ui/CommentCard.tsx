import type { CommentInterface } from "../model/types";
import styles from './CommentCard.module.css';

const Comment = ({ comments }: { comments: CommentInterface }) => {
    return (
        <div>
            <p className={styles.commentName}>{comments.name}</p>
            <p className={styles.commentBody}>{comments.body}</p>
        </div>
    );
};

export default Comment;
