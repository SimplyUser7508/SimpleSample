import styles from './Footer.module.css';

const Footer = () => {
  return (
    <div className={styles.myFooter}>
      <img
        src="https://cdn.betterttv.net/emote/5eaa12a074046462f768344b/3x.webp"
        alt="emote"
        className={styles.footerImage}
      />
    </div>
  );
};

export default Footer;
