import styles from './TodoCard.module.css';
import type { ToDoInterface } from '../model/type';
import { useState } from 'react';

interface TodoCardProps {
  todo: ToDoInterface;
}

const TodoCard = ({ todo }: TodoCardProps) => {
  const [completed, setCompleted] = useState(todo.completed);

  const toggleCompleted = () => setCompleted(prev => !prev);

  return (
    <div className={`${styles.todoCard} ${completed ? styles.completed : ''}`}>
      <input 
        type="checkbox" 
        checked={completed} 
        onChange={toggleCompleted} 
        className={styles.checkbox}
      />
      <span className={styles.title}>{todo.title}</span>
    </div>
  );
};

export default TodoCard;
