import { useState } from "react";
import Modal from "@shared/ui/Modal/MyModal";
import styles from "./AboutProject.module.css";

export const AboutProject = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div
      className={styles.aboutProjectContainer}
      onMouseEnter={() => setShowModal(true)}
      onMouseLeave={() => setShowModal(false)}
    >
      <span className={styles.aboutProject}>
        О проекте
      </span>

      <Modal open={showModal}>
        <Modal.Header>
          Дарова  
        </Modal.Header>
        <Modal.Body>
          <p>
            Здесь написан рандомный текст пришдший мне в голову, чтобы заполнить пространство.<br />
            Если тебе выворачивает от цвета моего футера в светлой теме, то поздравляю - ты нормальный человек.<br />
            По всем вопросам можешь задать вопросы. Как до вмешательства человека выглядел банан - дикий огурец.<br />
            Пышные и мягкие оладьи на кефире:<br />
            Кефир - 220 мл<br />
            Яйца - 1 шт.<br />
            Сахар - 60 г<br />
            Сода - 0,5 ч. ложки<br />
            Мука - 200 г<br />
          </p>
        </Modal.Body>
        <Modal.Footer>
          <p>
            Дополнительной информации не будет...
          </p>
        </Modal.Footer>
      </Modal>
    </div>
  );
};
