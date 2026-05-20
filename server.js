const express = require("express");

const mysql = require("mysql2");

const cors = require("cors");

const path = require("path");

const app = express();


// MIDDLEWARE

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended:true }));


// PUBLIC FOLDER

app.use(express.static(path.join(__dirname,"public")));


// MYSQL CONNECTION

const db = mysql.createConnection({

    host:"localhost",

    user:"root",

    password:"root123",

    database:"payslipdb"

});


// CONNECT MYSQL

db.connect((err)=>{

    if(err){

        console.log("MySQL Connection Failed");

        console.log(err);

    }
    else{

        console.log("MySQL Connected Successfully");

    }

});


// HOME PAGE

app.get("/",(req,res)=>{

    res.sendFile(path.join(__dirname,
    "public",
    "index.html"));

});


// SAVE PAYSLIP

app.post("/savePayslip",(req,res)=>{

    console.log(req.body);

    const data = req.body;

    const sql = `

    INSERT INTO employee_payslip(

    name,
    pers_no,
    designation,
    pan,
    department,
    doj,
    pay_from,
    pay_to,
    paid_days,
    pf_no,
    uan,
    basic_pay,
    hra,
    meal_coupon,
    total_earnings,
    income_tax,
    pf_contribution,
    prof_tax,
    medical_insurance,
    sodexo_deduction,
    total_deductions,
    net_pay,
    bank_name,
    bank_account

    )

    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)

    `;


    db.query(sql,[

        data.name,
        data.pers_no,
        data.designation,
        data.pan,
        data.department,
        data.doj,
        data.pay_from,
        data.pay_to,
        data.paid_days,
        data.pf_no,
        data.uan,
        data.basic_pay,
        data.hra,
        data.meal_coupon,
        data.total_earnings,
        data.income_tax,
        data.pf_contribution,
        data.prof_tax,
        data.medical_insurance,
        data.sodexo_deduction,
        data.total_deductions,
        data.net_pay,
        data.bank_name,
        data.bank_account

    ],(err,result)=>{

        if(err){

            console.log(err);

            res.status(500).send(
            "Error Saving Payslip");

        }
        else{

            console.log(
            "Payslip Saved Successfully");

            res.send(
            "Payslip Saved Successfully");

        }

    });

});
// SEARCH EMPLOYEE

app.get("/searchPayslip", (req, res) => {

    const search = req.query.search;

    const sql = `
    SELECT * FROM employee_payslip
    WHERE name LIKE ?
    OR pers_no LIKE ?
    `;

    db.query(
        sql,
        [`%${search}%`, `%${search}%`],
        (err, result) => {

            if(err){

                console.log(err);
                res.send([]);

            } else {

                res.send(result);

            }

        }
    );

});


// SERVER

app.listen(3000,()=>{

    console.log(
    "Server Running on Port 3000");

});