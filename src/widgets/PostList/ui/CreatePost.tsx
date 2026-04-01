import Button from '@shared/ui/Button/Button';
import { Plus } from 'lucide-react';
import styles from './CreatePost.module.css';
import { useState } from 'react';
import { useAddPostMutation } from '@entities/post/api/postsApi';
import { useParams } from 'react-router-dom';

const CreatePost = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const { id } = useParams();
    const [addPost, { isLoading: isEditing }] = useAddPostMutation();

    const handleSave: React.MouseEventHandler<HTMLButtonElement> = () => {
        addPost({
            userId: Number(id),
            title,
            body
        });
        setIsOpen(false);
        setTitle('');
        setBody('');
    };

    const handleCreatePost: React.MouseEventHandler<HTMLButtonElement> = () => {
        setIsOpen(prev => !prev);
    };

    const handleTitleChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
        setTitle(e.target.value);
    };

    const handleBodyChange: React.ChangeEventHandler<HTMLTextAreaElement> = (e) => {
        setBody(e.target.value);
    };

    return (
        <>
            <Button variant="textBtn" className={styles.createPostBtn} onClick={handleCreatePost}>
                {isOpen ? (
                    <p>Save Draft</p>
                ) : (
                    <>
                        <Plus size={25} strokeWidth={1} />
                        <p>Create Post</p>
                    </>
                )}
            </Button>
            {isOpen &&
                <div className={styles.createPost}>
                    <span className={styles.inputContainer}>
                        <input
                            value={title}
                            onChange={handleTitleChange}
                            className={styles.myInput}
                            placeholder="Title"
                        />
                        <Button
                            variant="textBtn"
                            onClick={handleSave}
                            disabled={isEditing || !title}
                            className={styles.saveBtn}>
                            Post
                        </Button>
                    </span>
                    <textarea
                        value={body}
                        onChange={handleBodyChange}
                        className={styles.myTextarea}
                        placeholder="Body text (optional)"
                    />
                </div>
            }
        </>
    );
};

export default CreatePost;
