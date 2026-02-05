const mysql2 = require('mysql2');


const dbconnection = mysql2.createPool({
    host: "localhost",
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE,
    connectionLimit: 10,
});



// //Test the connection with a simple query
// dbconnection.execute("SELECT 'test' AS test", (err, result) => {
//     if (err) {
//         console.log("Database connection error:", err.message);
//     } else {
//         console.log("Database connected successfully!");
//         console.log(result);
//     }
// });



 module.exports=dbconnection.promise();



