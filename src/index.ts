import express from "express";
import fs from "fs"
import { User } from "./interfaces";


const app = express();

const port = "3000";

app.use(express.json());
app.listen(3000, "0.0.0.0", () => {
	console.log(`App listening on port http://localhost:${port}`);
});

const dbFile = "database/users.json";
const fileContent = fs.readFileSync(dbFile, "utf-8");
let users: User[] = JSON.parse(fileContent);

app.get("/usuarios", (req, res) => {
	res.status(200).send(users);
});

app.get("/usuarios/:id", (req, res) => {
	const id = req.params.id;
	const user = users.filter(u => u.id === Number(id));

	if (user.length === 0) {
		res.status(404).send("User not found");
	}

	res.send(user);
});

app.post("/usuarios", (req, res) => {
	const user = req.body
	res.send(users);
});