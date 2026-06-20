const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();

/* Middleware */

app.use(cors());
app.use(express.json());

/* Public Folder */

app.use(express.static(path.join(__dirname, "public")));

/* MySQL Connection */

const db = mysql.createConnection({

    host: "localhost",
    user: "root",
    password: "",
    database: "vendorhub"

});

/* Connect MySQL */

db.connect((err) => {

    if(err){

        console.log("Database Connection Failed");
        console.log(err);

    }else{

        console.log("MySQL Connected");
    }
});

/* Home Route */

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "public", "index.html"));

});

app.post("/signup",(req,res)=>{

    const {
        username,
        phone,
        password
    } = req.body;

    const sql =

    `INSERT INTO user1
    (username, phone, password)

    VALUES (?, ?, ?)`;

    db.query(

        sql,

        [username, phone, password],

        (err,result)=>{

            if(err){

                console.log(err);

                res.json({

                    message:"Signup Failed"
                });

            }else{

                res.json({

                    message:"Signup Successful"
                });
            }
        }
    );
});

app.post("/login", (req, res) => {

    const { phone, password } = req.body;



    const sql = `
        SELECT * FROM user1
        WHERE phone = ? AND password = ?
    `;

    db.query(sql, [phone, password], (err, result) => {

        if (err) {

            console.log(err);

            return res.json({
                message: "Login Failed"
            });
        }

        

        if (result.length > 0) {

            res.json({
                message: "Login Successful"
            });

        } else {

            res.json({
                message: "Invalid Credentials"
            });
        }
    });
});

/* Get Bookings */

app.get("/bookings", (req, res) => {

    const sql = "SELECT * FROM bookings";

    db.query(sql, (err, result) => {

        if(err){

            console.log(err);
            res.status(500).json({

                message: "Error Fetching Data"
            });

        }else{

            res.json(result);
        }
    });
});

/* Book Vendor */

app.post("/book-vendor", (req, res) => {

    const {
        customer_name,
        phone,
        vendor_name,
        booking_date,
        details
    } = req.body;

    const sql = `

    INSERT INTO bookings
    (customer_name, phone, vendor_name, booking_date, details)

    VALUES (?, ?, ?, ?, ?)

    `;

    db.query(

        sql,

        [
            customer_name,
            phone,
            vendor_name,
            booking_date,
            details
        ],

        (err, result) => {

            if(err){

                console.log(err);

                res.status(500).json({

                    message: "Booking Failed"
                });

            }else{

                res.json({

                    message: "Vendor Booked Successfully"
                });
            }
        }
    );
});

/* Delete Booking */

app.delete("/delete-booking/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM bookings WHERE booking_id = ?";

    db.query(sql, [id], (err, result) => {

        if(err){

            console.log(err);

            res.status(500).json({

                message: "Delete Failed"
            });

        }else{

            res.json({

                message: "Booking Deleted Successfully"
            });
        }
    });
});


app.put("/update-booking/:id",(req,res)=>{

    const id = req.params.id;

    const {
        customer_name,
        phone,
        vendor_name,
        booking_date,
        details
    } = req.body;

    const sql = `

    UPDATE bookings

    SET
    customer_name = ?,
    phone = ?,
    vendor_name = ?,
    booking_date = ?,
    details = ?

    WHERE booking_id = ?

    `;

    db.query(

        sql,

        [
            customer_name,
            phone,
            vendor_name,
            booking_date,
            details,
            id
        ],

        (err,result)=>{

            if(err){

                console.log(err);

                res.json({

                    message:"Update Failed"
                });

            }else{

                res.json({

                    message:"Booking Updated Successfully"
                });
            }
        }
    );
});

/* Start Server */

app.listen(5000, () => {

    console.log("VendorHub Running On Port 5000");

});