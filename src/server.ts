import express from "express";
import dotenv from "dotenv";
import { logger } from "./config/logger.js";
import  "./config/database.js";

dotenv.config({ quiet: true });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/v1/", (req, res) => {
    res.status(200).send({
        msg: "server running",
        URL: `http://localhost:${process.env.SERVER_PORT}${req.url}`,
        version: "v1",
    });
});

app.listen(process.env.SERVER_PORT, () => {
    logger.info("Server Running");
    logger.info("port: http://localhost:3000/api/v1/");
});
