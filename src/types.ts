/** A single task in the list. */
export interface Todo {
    id: string;
    title: string;
    des: string;
    iscomp: boolean;
}

/** The three views of the list the toggle group can show. */
export type TodoFilter = "ALL" | "Done" | "Not-Done";

export function isTodoFilter(value: string): value is TodoFilter {
    return value === "ALL" || value === "Done" || value === "Not-Done";
}
