// app.js
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
//const AuthRoutes = require('./routes/authRoutes');
const UserRoutes = require("./routes/Users");
const YearRoutes = require("./routes/Year");
const SubjectRoutes = require("./routes/Subject");
const ModeTypeRoutes = require("./routes/ModeType");
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

app.use("/api/users", UserRoutes);
app.use("/api/year", YearRoutes);
app.use("/api/subject", SubjectRoutes);
app.use("/api/modeType", ModeTypeRoutes);
// app.use("/api/subjects", subjectRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
