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
	const user: User = req.body

	if (!user.id || !user.name) {
		return res.status(400);
	}

	const userExists = users.find(u => u.id === user.id);

	if (userExists) {
		return res.status(409).send("Usuário já existe");
	}

	users.push({ ...user });

	const json = JSON.stringify(users, null, 2);
	fs.writeFileSync(dbFile, json, "utf-8");

	res.status(201).send(user);
});

app.patch("/usuarios/:id", (req, res) => {
	const id = req.params.id;
	const data = req.body;

	if (!data.id || !data.name) {
		return res.status(400);
	}

	const user = users.filter(u => u.id === Number(id));

	if (user.length === 0) {
		return res.status(404).send("User not found");
	}

	const userIndex = users.findIndex(u => u.id === Number(id));

	users[userIndex] = {...data};

	const json = JSON.stringify(users, null, 2);
	fs.writeFileSync(dbFile, json, "utf-8");

	res.status(200).send(data);
});

app.delete("/usuarios/:id", (req, res) => {
	const id = req.params.id;
	const user = users.filter(u => u.id === Number(id));

	if (user.length === 0) {
		return res.status(404).send("User not found");
	}

	const userIndex = users.findIndex(u => u.id === Number(id));

	users.splice(userIndex, 1);

	const json = JSON.stringify(users, null, 2);
	fs.writeFileSync(dbFile, json, "utf-8");

	res.status(200);
});