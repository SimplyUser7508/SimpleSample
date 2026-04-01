import { useCallback, useState } from "react";
import type { ToDoInterface } from "@entities/todo/model/type";
import { filterByLength } from "@features/PostLengthFilter/lib/filterByLength";
import TodoCard from "@entities/todo/ui/TodoCard";
import styles from './TodoList.module.css';
import PostLengthFilter from "@features/PostLengthFilter/ui/PostLengthFilter";

interface TodoListProps {
  todos: ToDoInterface[];
}

const TodoList = ({ todos }: TodoListProps) => {
  const [sortDesc, setSortDesc] = useState<boolean>(false);

  const filteredTodos = filterByLength({ entitys: todos, sortDesc});

  const handleFilter: React.MouseEventHandler<HTMLButtonElement> = useCallback(() => {
    setSortDesc(prev => !prev);
  }, []);

  return (
    <div className={styles.todoList}>
      <PostLengthFilter sortDesc={sortDesc} onFilter={handleFilter} sortEnabled={true} />
      {filteredTodos.map(todo => (
        <TodoCard key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
