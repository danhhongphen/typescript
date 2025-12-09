
interface IProps {
    todos: {
        id: number;
        title: string;
        isComplete: boolean;
    }[],
    owner: string;
    age: number;
    isDeveloper: boolean;
    deleteTodo: (id: number) => void;
}


const TodoData = (props: IProps) => {
    const todos = props.todos;
    const { deleteTodo } = props;

    return (
        <>
            {todos.map(item => {
                return (
                    <div style={{ display: "flex", padding: "10px 0" }} key={item.id}>
                        <div>{item.id} - {item.title}</div>
                        <div>&nbsp;<button onClick={() => deleteTodo(item.id)}>Delete</button></div>
                    </div>
                )
            })}

        </>
    );
}

export default TodoData;