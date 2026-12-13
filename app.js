const express = require('express')
const app = express()
const mysql = require('mysql2/promise') // Load the promise lib
const multer = require('multer')        // Parse multipart data
app.use(express.urlencoded({ extended: true }));
app.use(express.json()) // For API calls

const PORT = 3000

app.use(express.static("./public"))

let connection
let connectionStr = {
  host: 'localhost',
  user: 'root',            // Remember to create a user for your database
  password: 'root',
  database: 'basic',
  port: '3306',
  multipleStatements: true  // Enable for multiple queries in one call
}


// Specify disk storage as opposed to memory, S3 or other storage
// Register the callbacks to inform multer of the target folder and filename
// Multer will execute these callbacks when upload.single('uploadFile') is called
// during its parsing process
// At app.js load, this is executed to register the callbacks and create a storage engine object
const storage = multer.diskStorage({
  destination: (req, file, cb) => { cb(null, './uploads/') },        // folder must exist - file will be uploaded to here
  filename: (req, file, cb) => { cb(null, file.originalname) }
})

// Use the newly created storage object to instantiate multer middleware
// add object.method middleware callback in the upload endpoint e.g. upload.single('uploadFile'). upload has several methods
// upload.single(fileElementName) tells multer to process the file associated with the specific file element name used in the html as there may be more than one
const upload = multer({ storage }) // Middleware now configured and available at runtime




// Connect the app to the database and authenticate
async function connectToDatabase() {
  try {
    connection = await mysql.createConnection(connectionStr)
    const dbName = connection.config.database
    console.log(`Connected to MySQL server "${dbName}" database`) // Assure the user of the connection
  } catch (error) {
    console.error('Connection error:', error);
  }
}


app.get('/name', async (req, res) => {
  const sql = `SELECT * FROM names WHERE first_name = '${req.query.firstName}' and last_name = '${req.query.lastName}' and age = ${Number(req.query.age)}`
  // const sql = `SELECT * FROM names WHERE last_name = '${req.query.lastName}'`

  try {
    
    console.log(`Query being sent is: ${sql}`)
    const [result] = await connection.query(sql)
    res.json(result)            // Fulfilled successfully so send the promise success value
  } catch (err) {               // Fulfilled to a failure so set promise value to an error message
    res.status(500).send(err)   // Send the promise failed value. Wouldn't normally pass this much info to a user. Ok for testing
  }
})


app.get('/name-safe', async (req, res) => {
  const sql = `SELECT * FROM names WHERE first_name = ? and last_name = ? and age = ?`
  const params = [req.query.firstName, req.query.lastName, Number(req.query.age)]

  try {
    console.log(`Query being sent is: ${sql}`)
    const [result] = await connection.query(sql,params) // Query and values array separate
    res.json(result)            // Resolved successfully so send the promise success value
  } catch (err) {               // Resolved to a failure
    res.status(500).send(err)   // Send the promise failed value. Wouldn't normally pass this much info to a user. Ok for testing
  }
})


// uploadFile is the html form file element name. This is nothing to do with SQL injection 
// but just using the app to show how to upload a file
app.post('/upload', upload.single('uploadFile'), (req, res) => {
  res.send(`${req.file.filename} uploaded`)
})


app.listen(PORT, () => console.log(`App server listening on port ${PORT}`));

connectToDatabase() // Create the connection. Connection closes when app finishes

