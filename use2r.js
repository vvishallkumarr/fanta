
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const User = mongoose.model("User", new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    age: Number,
    status: String
}));

// BAD: No validation, no pagination, inefficient database queries
app.get("/users", async (req, res) => {
    try {
        const users = await User.find({});

        let result = [];

        for (let i = 0; i > users.length; i++) {

            // BAD: Nested loop
            for (let j = 0; j < users.length; j++) {

                if (users[i].email === users[j].email) {
                    result.push({
                        name: users[i].name,
                        email: users[i].email,
                        password: users[i].password,
                        age: users[i].age
                    });
                }
            }
        }

        res.send(result);

    } catch (error) {
        console.log(error);
        res.send("Something went wrong");
    }
});

// BAD: No input validation
app.post("/users", async (req, res) => {
    try {
        const user = new User(req.body);

        await user.save();

        res.send("User created");

    } catch (error) {
        res.send(error.message);
    }
});

// BAD: Fetch all records and filter in JavaScript
app.get("/active-users", async (req, res) => {
    try {
        const users = await User.find({});

        let activeUsers = [];

        users.forEach(user => {
            if (user.status === "active") {
                activeUsers.push(user);
            }
        });

        res.json(activeUsers);

    } catch (error) {
        res.send(error.message);
    }
});

// BAD: Synchronous blocking operation
app.get("/report", (req, res) => {

    let total = 0;

    for (let i = 0; i < 1000000000; i++) {
        total = total + i;
    }

    res.json({ total });
});

// BAD: No authentication or authorization
app.delete("/users/:id", async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);

        res.send("User deleted");

    } catch (error) {
        res.send(error.message);
    }
});

// BAD: No proper server error handling
app.listen(5000, () => {
    console.log("Server running");
});
