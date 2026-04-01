import { NavLink, useParams } from "react-router-dom";
import Button from "../../shared/ui/Button/Button";
import styles from './UserTabs.module.css';

const UserTabs = () => {
    const { id } = useParams();

    return (
        <div className={styles.navigationButtons}>
            <NavLink to={`/users/${id}/posts`}>
                <Button
                    variant="textBtn"
                    className={styles.postsBtn}
                >
                    My Posts
                </Button>
            </NavLink>
            <NavLink to={`/users/${id}/albums`}>
                <Button
                    variant="textBtn"
                    className={styles.postsBtn}
                >
                    Albums
                </Button>
            </NavLink>
            <NavLink to={`/users/${id}/todos`}>
                <Button
                    variant="textBtn"
                    className={styles.postsBtn}
                >
                    Todos
                </Button>
            </NavLink>
            <NavLink to={`/posts`}>
                <Button
                    variant="textBtn"
                    className={styles.postsBtn}
                >
                    All Posts
                </Button>
            </NavLink>
        </div>
    );
};

export default UserTabs;
