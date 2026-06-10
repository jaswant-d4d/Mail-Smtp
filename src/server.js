import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();

const PORT = process.env.PORT || 5050

app.use(cors({
    origin: "*",
    credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", routes)

app.get("/", async (req, res) => {
    res.json({ message: "SMTP Project Working Fine!" })
});


app.listen(PORT, () => { console.log(`app listening on port ${PORT}`) })