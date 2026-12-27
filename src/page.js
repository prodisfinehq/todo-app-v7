const escape = (text) =>
  text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

function row({ id, text, done }) {
  if (done) {
    return `<li><s>${escape(text)}</s></li>`;
  }
  return `<li>${escape(text)}
    <form method="post" action="/todos/${id}/done"><button>Done</button></form></li>`;
}

export function page(todos) {
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Todo, v7</title>
<h1>Todo</h1>
<ul>${todos.map(row).join("\n")}</ul>
<form method="post" action="/todos">
  <input name="text" maxlength="200" aria-label="New todo" required>
  <button>Add</button>
</form>
</html>`;
}
