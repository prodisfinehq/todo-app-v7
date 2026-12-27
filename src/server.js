import express from "express";
import { add, finish, list } from "./todos.js";
import { page } from "./page.js";

const app = express();
app.use(express.urlencoded({ extended: false, limit: "2kb" }));

app.get("/", (_request, response) => {
  response.send(page(list()));
});

app.post("/todos", (request, response) => {
  const text = request.body?.text?.trim();
  if (text) {
    add(text);
  }
  response.redirect("/");
});

app.post("/todos/:id/done", (request, response) => {
  finish(Number(request.params.id));
  response.redirect("/");
});

// FIXME: every restart forgets everything. In v3 we had a database.
app.listen(3000, "127.0.0.1", () => {
  console.log("http://localhost:3000");
});
