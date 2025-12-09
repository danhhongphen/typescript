import React, { useState } from "react";
import TodoData from "./todo.data";
import TodoInput from "./todo.input";


interface ITodo {
    id: number,
    title: string,
    isComplete: boolean
}

const TodoList = () => {


    // const todos = [
    //     {
    //         id: 1,
    //         title: "Learn React TypeScript",
    //         isComplete: false
    //     },
    //     {
    //         id: 2,
    //         title: "Subscribe Youtube HoiDanIT",
    //         isComplete: true
    //     },
    //     {
    //         id: 3,
    //         title: "Learn English",
    //         isComplete: true
    //     },
    // ]

    const [listTodo, setListTodo] = useState<ITodo[]>([]);

    const addNewTodo = (todo: ITodo) => {
        setListTodo([...listTodo, todo]);
    }

    const deleteTodo = (id: number) => {
        if (!id) {
            return;
        }

        const filter = listTodo.filter(item => item.id !== id);
        setListTodo(filter);
    }

    return (
        <>
            <div style={{
                width: "600px",
                margin: "50px auto",
                border: "1px solid #ccc",
                borderRadius: 10,
                padding: 10
            }}>
                <div>Todo list</div>
                <hr />
                <br />
                <TodoInput addNewTodo={addNewTodo} />
                <br />
                <TodoData todos={listTodo} owner="phanh" age={25} isDeveloper={true} deleteTodo={deleteTodo} />
            </div>
        </>
    );
}

export default TodoList;