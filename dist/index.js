import express from "express";
import UserRoute from "./routes/UserRoute.js";
import ToDoRoute from "./routes/ToDoRoute.js";
import AuthRoute from "./routes/AuthRoute.js";
import PermissionRoute from "./routes/PermissionRoute.js";
import dotenv from "dotenv";
dotenv.config(); // <-- important !
const app = express();
const port = 3000;
app.use(express.json());
app.use('/auth', AuthRoute);
app.use('/users', UserRoute);
app.use("/ToDo", ToDoRoute);
app.use("/permissions", PermissionRoute);
app.listen(port, () => {
    console.log(`server demarer sur : http://localhost:${port}/`);
});
//# sourceMappingURL=index.js.map