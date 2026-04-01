import { Outlet } from 'react-router-dom';
import styles from './UserPage.module.css';
import UserProfile from '../../entities/user/ui/UserProfile';
import { useUser } from '../../features/fetchHooks/useUser';
import UserTabs from '../../widgets/UserTabs/UserTabs';

const UserPage = () => {
    const { user, loading } = useUser();

    return (
        <div className={styles.userProfilePage}>
            {!loading && user && <><UserProfile user={user} /><UserTabs /></>}
            <div className={styles.userContent}>
                <Outlet />
            </div>
        </div>
    );
};

export default UserPage;