
import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Todo } from "../types";

export interface TodosContextValue {
    doto: Todo[];
    setdoto: Dispatch<SetStateAction<Todo[]>>;
}

export const TodosCon = createContext<TodosContextValue>({
    doto: [],
    setdoto: () => {},
});
