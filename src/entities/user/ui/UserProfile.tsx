import styles from './UserProfile.module.css';
import type { UserInterface } from '../model/types';

type UserProfileProps = {
  user: UserInterface;
};

const UserProfile = ({ user }: UserProfileProps) => {
  return (
    <div className={styles.userProfile}>
      <div className={styles.backLink}>
        <img src={user.avatarUrl} alt={"loading img error"} className={styles.avatar} />
        <div className={styles.userInfo}>
          <h1>{user.name}</h1>
          <p className={styles.username}>username: {user.username}</p>
        </div>
      </div>
      <p><b>Email</b>: {user.email}</p>
      <p><b>Phone</b>: {user.phone}</p>
      <p><b>Website</b>: {user.website}</p>
      <p><b>Company</b>: {user.company.name}</p>
      <p><b>Address</b>: {user.address.street}, {user.address.suite}, {user.address.city}</p>
    </div>
  );
};

export default UserProfile;
