const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const taskRoutes =
require("./src/routes/taskRoutes");
const errorHandler =
require("./src/middleware/errorHandler");
const app = express();

const PORT = 5000;

app.use(cors());
app.use(morgan("dev"));
app.use(helmet());
app.use(express.json());

app.get("/", (req,res)=>{

    res.json({
        message:"TaskFlow API Running"
    });

});
app.use(
    "/api/tasks",
    taskRoutes
);
app.use(errorHandler);

app.listen(PORT, ()=>{

    console.log(
        `Server running on port ${PORT}`
    );

});