// app.js
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
//const AuthRoutes = require('./routes/authRoutes');
const UserRoutes = require("./routes/Users");
const YearRoutes = require("./routes/Year");
const AnswerRoutes = require("./routes/Answer");
const ProgressRoutes = require("./routes/Progress");
const QuestionRoutes = require("./routes/Question");
const TestRoutes = require("./routes/Test");
const SubjectRoutes = require("./routes/Subject");
const ModeTypeRoutes = require("./routes/ModeType");
const sequelize = require("./config/database");
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

app.use("/api/users", UserRoutes);
app.use("/api/year", YearRoutes);
app.use("/api/subject", SubjectRoutes);
app.use("/api/modeType", ModeTypeRoutes);
app.use("/api/answer", AnswerRoutes);
app.use("/api/progress", ProgressRoutes);
app.use("/api/questions", QuestionRoutes);
app.use("/api/tests", TestRoutes);
const path = require("path");

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// app.use("/api/subjects", subjectRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

sequelize
  .authenticate()
  .then(() => {
    console.log("Connection has been established successfully.");
  })
  .catch((error) => {
    console.error("Unable to connect to the database:", error);
  });

// const xlsx = require('xlsx');
// const { QueryTypes } = require('sequelize');
// const path = require('path'); // Import path module

// const convertExcelToDatabase = async () => {
//   try {
//     const filePath = path.join(__dirname, '2022 AGRIC OBJ(1).xlsx'); // Absolute path to the Excel file

//     // Read the Excel file
//     const workbook = xlsx.readFile(filePath);
//     const sheet = workbook.Sheets[workbook.SheetNames[0]];
//     const data = xlsx.utils.sheet_to_json(sheet, { header: 1 }); // Read as a 2D array
//     console.log(data);

//     // Remove the header row (if present)
//     data.shift();

//     // Transform data into the desired format
//     const formattedData = data
//       .map((row, index) => {
//         const [question, yearColumn, explanation, correctAnswer, answer1, answer2, answer3, answer4] = row;

//         if (!yearColumn || yearColumn.trim() === '') {
//           console.error(`Missing 'Year' value at row ${index + 2}:`, row);
//           return null; // Skip rows with missing 'Year'
//         }

//         // Split Year column into examType, subject, and year
//         const parts = yearColumn.split(' ');
//         if (parts.length < 3) {
//           console.error(`Invalid format in 'Year' column at row ${index + 2}: "${yearColumn}"`, row);
//           return null; // Skip invalid rows
//         }

//         const examType = parts[0].toUpperCase(); // Convert to uppercase
//         const subjectName = parts[1];
//         const year = parseInt(parts[2], 10);

//         if (isNaN(year)) {
//           console.error(`Invalid 'year' value at row ${index + 2}: "${yearColumn}"`);
//           return null; // Skip invalid rows
//         }

//         const correctAnswerParsed = parseInt(correctAnswer, 10);
//         if (isNaN(correctAnswerParsed)) {
//           console.error(`Invalid 'correctAnswer' value at row ${index + 2}: "${correctAnswer}"`);
//           return null; // Skip invalid rows
//         }

//         return {
//           examType,
//           subjectName,
//           year,
//           question,
//           explanation,
//           correctAnswer: correctAnswerParsed,
//           option_a: answer1,
//           option_b: answer2,
//           option_c: answer3,
//           option_d: answer4,
//         };
//       })
//       .filter((entry) => entry !== null); // Filter out invalid rows

//     if (formattedData.length === 0) {
//       throw new Error('No valid data to insert into the database.');
//     }

//     // Insert unique subjects into the subjects table
//     const uniqueSubjects = [
//       ...new Set(formattedData.map((entry) => entry.subjectName)),
//     ];

//     const subjectIdMap = {}; // Map to store subject_id for each unique subject

//     for (const subjectName of uniqueSubjects) {
//       // Check if the subject already exists
//       const [existingSubject] = await sequelize.query(
//         `SELECT subject_id FROM subjects WHERE name = :name`,
//         {
//           replacements: { name: subjectName },
//           type: QueryTypes.SELECT,
//         }
//       );

//       if (existingSubject) {
//         subjectIdMap[subjectName] = existingSubject.subject_id;
//       } else {
//         // Insert the new subject and retrieve the last inserted ID
//         await sequelize.query(
//           `INSERT INTO subjects (name) VALUES (:name)`,
//           {
//             replacements: { name: subjectName },
//             type: QueryTypes.INSERT,
//           }
//         );

//         const [result] = await sequelize.query(`SELECT LAST_INSERT_ID() AS subject_id`, {
//           type: QueryTypes.SELECT,
//         });

//         subjectIdMap[subjectName] = result.subject_id;
//       }
//     }

//     // Insert unique year records into the years table
//     const uniqueYearRecords = [
//       ...new Set(
//         formattedData.map(
//           (entry) => `${entry.examType}-${entry.subjectName}-${entry.year}`
//         )
//       ),
//     ];

//     const yearIdMap = {}; // Map to store year_id for each unique combination

//     for (const record of uniqueYearRecords) {
//       const [examType, subjectName, year] = record.split('-');
//       const subject_id = subjectIdMap[subjectName];

//       if (!subject_id) {
//         console.error(`Subject not found for record: ${record}`);
//         continue;
//       }

//       // Check if the year record already exists
//       const [existingYear] = await sequelize.query(
//         `SELECT year_id FROM years WHERE examType = :examType AND subject_id = :subject_id AND year = :year`,
//         {
//           replacements: { examType, subject_id, year },
//           type: QueryTypes.SELECT,
//         }
//       );

//       if (existingYear) {
//         yearIdMap[record] = existingYear.year_id;
//       } else {
//         // Insert the new year record, including the subject name
//         await sequelize.query(
//           `INSERT INTO years (examType, subject_id, subject, year) VALUES (:examType, :subject_id, :subject, :year)`,
//           {
//             replacements: { examType, subject_id, subject: subjectName, year },
//             type: QueryTypes.INSERT,
//           }
//         );

//         const [result] = await sequelize.query(`SELECT LAST_INSERT_ID() AS year_id`, {
//           type: QueryTypes.SELECT,
//         });

//         yearIdMap[record] = result.year_id;
//       }
//     }

//     // Insert data into the questions table
//     const insertQuery = `
//       INSERT INTO questions (year_id, subject_id, examType, year, subject, question, explanation, correctAnswer, option_a, option_b, option_c, option_d)
//       VALUES (:year_id, :subject_id, :examType, :year, :subject, :question, :explanation, :correctAnswer, :option_a, :option_b, :option_c, :option_d)
//     `;

//     for (const entry of formattedData) {
//       const yearKey = `${entry.examType}-${entry.subjectName}-${entry.year}`;
//       const year_id = yearIdMap[yearKey];
//       const subject_id = subjectIdMap[entry.subjectName];

//       if (!year_id || !subject_id) {
//         console.error(
//           `Year or subject record not found for entry: ${JSON.stringify(entry)}`
//         );
//         continue;
//       }

//       await sequelize.query(insertQuery, {
//         replacements: {
//           year_id,
//           subject_id,
//           examType: entry.examType,
//           year: entry.year,
//           subject: entry.subjectName,
//           question: entry.question,
//           explanation: entry.explanation,
//           correctAnswer: entry.correctAnswer,
//           option_a: entry.option_a,
//           option_b: entry.option_b,
//           option_c: entry.option_c,
//           option_d: entry.option_d,
//         },
//         type: QueryTypes.INSERT,
//       });
//     }

//     console.log(`Successfully inserted ${formattedData.length} records into the database.`);
//   } catch (error) {
//     console.error('Error converting Excel to database:', error.message, error, error.stack);
//   }
// };




// Call the function
// convertExcelToDatabase();


// User.hasMany(UserAnswers, { foreignKey: 'user_id' });
// UserAnswers.belongsTo(User, { foreignKey: 'user_id' });

// Question.hasMany(UserAnswers, { foreignKey: 'question_id' });
// UserAnswers.belongsTo(Question, { foreignKey: 'question_id' });