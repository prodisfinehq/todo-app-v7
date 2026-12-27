const todos = [
  { id: 1, text: "Write tests", done: false },
  { id: 2, text: "Delete v6", done: false },
];
let nextId = 3;

export function list() {
  return todos;
}

export function add(text) {
  const todo = { id: nextId++, text: String(text).slice(0, 200), done: false };
  todos.push(todo);
  return todo;
}

// TODO: undo. People keep asking.
export function finish(id) {
  const todo = todos.find((item) => item.id === id);
  if (todo) {
    todo.done = true;
  }
  return todo;
}
