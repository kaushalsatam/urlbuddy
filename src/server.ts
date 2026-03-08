import express from "express";
import apiRoutes from "./routes/api.routes";

const app = express();
app.use(express.json())

const PORT: number = 5000;

app.use("/api", apiRoutes);

app.listen(PORT, () => {
  console.log(`Server is up and running on http://localhost:${PORT}`);
});
