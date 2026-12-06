import express from "express";
import cors from "cors";
import { config } from "./config.js";
import { authRouter } from "./routes/auth.js";
import { centersRouter } from "./routes/centers.js";
import cookieParser from "cookie-parser";
import { usersRouter } from "./routes/users.js";
import { transfersRouter } from "./routes/transfers.js";
import { driversRouter } from "./routes/drivers.js";
import helmet from "helmet";
import { errorHandler, notFoundHandler } from "./middleware/errors.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: config.FRONTEND_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRouter);
app.use("/api/centers", centersRouter);
app.use("/api/users", usersRouter);
app.use("/api/transfers", transfersRouter);
app.use("/api/drivers", driversRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(config.PORT, () => {
  console.log(`API listening on http://localhost:${config.PORT}`);
});
