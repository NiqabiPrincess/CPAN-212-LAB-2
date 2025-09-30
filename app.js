const express = require("express");
const fs = require("fs").promises;

const app = express();
const PORT = 3000;

app.get("/callback", (req, res) => {
    function fetchData(callback) {
        setTimeout(() => {
            const data = { id: 1, name: "Zainab", method: "callback" };
            callback(null, data);
        }, 1000);
    }

    fetchData((err, data) => {
        if (err) {
            res.status(500).json({ error: "Something went wrong" });
        } else {
            res.json(data);
        }
    });
});

app.get("/promise", (req, res) => {
    function fetchDataPromise() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const data = { id: 2, name: "Zainab", method: "promise" };
                resolve(data);
            }, 1000);
        });
    }

    fetchDataPromise()
        .then((data) => res.json(data))
        .catch(() => res.status(500).json({ error: "Promise failed" }));
});

app.get("/async", async (req, res) => {
    function fetchDataAsync() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const data = { id: 3, name: "Zainab", method: "async/await" };
                resolve(data);
            }, 1000);
        });
    }

    try {
        const data = await fetchDataAsync();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Async/Await failed" });
    }
});

app.get("/file", async (req, res) => {
    try {
        const data = await fs.readFile("file1.txt", "utf8");
        res.json({ fileContent: data, method: "file read" });
    } catch (err) {
        res.status(500).json({
            error: "File read failed",
            details: err.message,
        });
    }
});

function simulateDelay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

app.get("/chain", async (req, res) => {
    try {
        let steps = [];

        await simulateDelay(500);
        steps.push("Login complete");

        await simulateDelay(500);
        steps.push("Fetched user data");

        await simulateDelay(500);
        steps.push("Rendered UI");

        res.json({ steps, method: "chain" });
    } catch (err) {
        res.status(500).json({ error: "Chaining failed" });
    }
});

app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});
