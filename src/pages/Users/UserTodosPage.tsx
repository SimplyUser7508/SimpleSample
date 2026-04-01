import { useGetTodosQuery } from '@entities/todo/api/todosApi';
import TodoCard from '@entities/todo/ui/TodoCard';
import ItemList from '@shared/ui/ItemList/ItemList';
import { useParams } from 'react-router-dom';
import styles from './UserPage.module.css';

const UserTodosPage = () => {
  const { id } = useParams();
  const { data: todos=[] } = useGetTodosQuery(Number(id));
  return (
    <div className={styles.userTodosPage}>
      <ItemList 
        items={todos}
        keyExtractor={(todo) => todo.id}
        renderItem={(todo) => <TodoCard todo={todo} key={todo.id} />}
      />
    </div>
  );
};

export default UserTodosPage;