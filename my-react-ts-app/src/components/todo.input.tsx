import { useState } from "react";



interface ITodo {
    id: number,
    title: string,
    isComplete: boolean
}

interface IProp {
    addNewTodo: (value: ITodo) => void
}

const TodoInput = (props: IProp) => {
    const [todo, setTodo] = useState<string>("");
    const { addNewTodo } = props;

    const handleChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        console.log(event.target.value);

        setTodo(event.target.value);
    }

    function randomInteger(min: number, max: number) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }


    const handleClick = () => {
        if (!todo) {
            return;
        }
        addNewTodo({
            id: randomInteger(1, 100000),
            title: todo,
            isComplete: true
        });
        setTodo("");
    }

    return (
        <>
            <div style={{ display: "flex", gap: 15 }}>
                <input value={todo} onChange={handleChangeInput} />
                <button onClick={handleClick}>Add todo</button>
            </div>
        </>
    );
}

export default TodoInput;