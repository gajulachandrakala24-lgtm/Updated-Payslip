// ===============================
// PAY FROM + LEAVE DAYS
// ===============================

document.getElementById("pay_from")
.addEventListener("change", calculatePayDays);

document.getElementById("leave_days")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayDays();

    calculatePayslip();

});

function calculatePayDays(){

    let payFrom =
    document.getElementById("pay_from").value;

    if(payFrom === "") return;

    let fromDate = new Date(payFrom);

    let year = fromDate.getFullYear();

    let month = fromDate.getMonth();

    // LAST DATE OF MONTH
    let lastDate =
    new Date(year, month + 1, 0);

    // SET PAY TO
    let yyyy = lastDate.getFullYear();

    let mm =
    String(lastDate.getMonth() + 1).padStart(2, '0');

    let dd =
    String(lastDate.getDate()).padStart(2, '0');

    let payToInput =
document.getElementById("pay_to");

// AUTO SET ONLY IF EMPTY
if(payToInput.value === ""){

    payToInput.value =
    `${yyyy}-${mm}-${dd}`;
}

    // TOTAL DAYS
    let totalDays =
    lastDate.getDate() -
    fromDate.getDate() + 1;

    // LEAVE DAYS
    let leaveDays =
    parseFloat(
        document.getElementById("leave_days").value
    ) || 0;

    // PAID DAYS
    let paidDays =
    totalDays - leaveDays;

    if(paidDays < 0){
        paidDays = 0;
    }

    document.getElementById("paid_days").value =
    paidDays.toFixed(2);

    // HEADER MONTH
    const monthNames = [
        "January","February","March",
        "April","May","June",
        "July","August","September",
        "October","November","December"
    ];

    document.getElementById("header_month").innerText =
    "For the Month of " +
    monthNames[month] +
    " / " +
    year;

    calculatePayslip();
}


// ===============================
// INPUT VALIDATIONS
// ===============================

// Only Letters
function onlyLetters(input) {

    input.value =
    input.value
    .replace(/[^A-Za-z\s]/g, '')
    .toUpperCase();

}

// Alpha Numeric
function alphaNumeric(input) {

    input.value =
    input.value.replace(/[^A-Za-z0-9]/g, '');

}

// Alpha Numeric + Special
function alphaNumericSpecial(input) {

    input.value =
    input.value.replace(/[^A-Za-z0-9\-\/]/g, '');

}

// Numbers Only
function numbersOnly(input) {

    input.value =
    input.value.replace(/[^0-9]/g, '');

}

// Decimal 2 Digits
function decimalOnly(input) {

    let value = input.value;

    // REMOVE INVALID CHARACTERS
    value = value.replace(/[^0-9.]/g, '');

    // ALLOW ONLY ONE DOT
    let parts = value.split('.');

    if(parts.length > 2){

        value =
        parts[0] + '.' + parts[1];
    }

    // LIMIT 2 DECIMAL DIGITS
    if(parts[1] !== undefined){

        parts[1] =
        parts[1].substring(0,2);

        value =
        parts[0] + '.' + parts[1];
    }

    input.value = value;
}


// ===============================
// APPLY VALIDATIONS
// ===============================

// NAME ONLY LETTERS
document.getElementById("name")
.addEventListener("input", function () {

    onlyLetters(this);

});

// DESIGNATION
document.getElementById("designation")
.addEventListener("input", function () {

    onlyLetters(this);

});

// DEPARTMENT
document.getElementById("department")
.addEventListener("input", function () {

    onlyLetters(this);

});

// PERSON NUMBER
document.getElementById("pers_no")
.addEventListener("input", function () {

    alphaNumeric(this);
 this.value =
    this.value.toUpperCase();
});

document.getElementById("pan")
.addEventListener("input", function () {

    // REMOVE INVALID CHARACTERS
    this.value =
    this.value
    .replace(/[^A-Za-z0-9]/g, '')
    .toUpperCase();

    // LIMIT TO 10 CHARACTERS
    this.value =
    this.value.substring(0,10);

    let panPattern =
    /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

    let error =
    document.getElementById("pan_error");

    // EMPTY
    if(this.value === ""){

        error.style.display = "none";
        return;
    }

    // VALID PAN
    if(panPattern.test(this.value)){

        error.style.display = "none";

    }else{

        error.style.display = "block";
    }

});

// PF NO
document.getElementById("pf_no")
.addEventListener("input", function () {

    alphaNumericSpecial(this);
 this.value =
    this.value.toUpperCase();
});

// UAN
document.getElementById("uan")
.addEventListener("input", function () {

    alphaNumeric(this);
this.value =
    this.value.toUpperCase();
});

// BANK ACCOUNT
document.getElementById("bank_account")
.addEventListener("input", function () {

    numbersOnly(this);

});


// ===============================
// DECIMAL FIELDS
// ===============================

document.getElementById("basic_pay")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayslip();

});
document.getElementById("actual_basic_pay")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayslip();

});

document.getElementById("meal_coupon")
.addEventListener("input", function () {

    decimalOnly(this);
 // AUTO COPY TO SODEXO
    document.getElementById("sodexo_deduction").value =
    this.value;
    calculatePayslip();

});

document.getElementById("transport_allowance")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayslip();

});

document.getElementById("prof_tax")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayslip();

});

document.getElementById("medical_insurance")
.addEventListener("input", function () {

    decimalOnly(this);

    calculatePayslip();

});

// ===============================
// CALCULATIONS
// ===============================

function calculatePayslip() {

    let actualBasicInput =
parseFloat(document.getElementById("actual_basic_pay").value) || 0;

    let mealCoupon =
    parseFloat(document.getElementById("meal_coupon").value) || 0;

    let transport =
    parseFloat(document.getElementById("transport_allowance").value) || 0;

    let profTax =
    parseFloat(document.getElementById("prof_tax").value) || 0;

    let medicalInsurance =
    parseFloat(document.getElementById("medical_insurance").value) || 0;

    let sodexoDeduction =
    parseFloat(document.getElementById("sodexo_deduction").value) || 0;

    let leaveDays =
    parseFloat(document.getElementById("leave_days").value) || 0;

    let paidDays =
    parseFloat(document.getElementById("paid_days").value) || 0;


    // TOTAL MONTH DAYS
    // PAY FROM DATE
let payFrom =
document.getElementById("pay_from").value;

let totalMonthDays = 30;

if(payFrom !== ""){

    let fromDate = new Date(payFrom);

    totalMonthDays =
    new Date(
        fromDate.getFullYear(),
        fromDate.getMonth() + 1,
        0
    ).getDate();
}


// PRORATED BASIC PAY
let actualBasicPay = 0;

if(totalMonthDays > 0){

    actualBasicPay =
    (actualBasicInput / totalMonthDays) * paidDays;
}

    // HRA
    let hra =
    actualBasicPay * 0.50;

    document.getElementById("hra").innerText =
    hra.toFixed(2);

    document.getElementById("hra_year").innerText =
    (hra * 12).toFixed(2);


    // TOTAL EARNINGS
    let totalEarnings =
    actualBasicPay +
    hra +
    mealCoupon +
    transport;

    document.getElementById("total_earnings").innerText =
    totalEarnings.toFixed(2);

    document.getElementById("total_earnings_year").innerText =
    (totalEarnings * 12).toFixed(2);


  // ===============================
// NEW TAX REGIME FY 2025-26
// ===============================

// YEARLY GROSS
let yearlyGross =
totalEarnings * 12;

// STANDARD DEDUCTION
let standardDeduction = 75000;

// TAXABLE INCOME
let taxableIncome =
yearlyGross - standardDeduction;

if(taxableIncome < 0){
    taxableIncome = 0;
}

// TAX CALCULATION
let yearlyTax = 0;

// 0 - 4L
if(taxableIncome <= 400000){

    yearlyTax = 0;
}

// 4L - 8L
else if(taxableIncome <= 800000){

    yearlyTax =
    (taxableIncome - 400000) * 0.05;
}

// 8L - 12L
else if(taxableIncome <= 1200000){

    yearlyTax =
    20000 +
    ((taxableIncome - 800000) * 0.10);
}

// 12L - 16L
else if(taxableIncome <= 1600000){

    yearlyTax =
    60000 +
    ((taxableIncome - 1200000) * 0.15);
}

// 16L - 20L
else if(taxableIncome <= 2000000){

    yearlyTax =
    120000 +
    ((taxableIncome - 1600000) * 0.20);
}

// 20L - 24L
else if(taxableIncome <= 2400000){

    yearlyTax =
    200000 +
    ((taxableIncome - 2000000) * 0.25);
}

// ABOVE 24L
else{

    yearlyTax =
    300000 +
    ((taxableIncome - 2400000) * 0.30);
}

// REBATE U/S 87A
if(taxableIncome <= 700000){

    yearlyTax = 0;
}

// 4% CESS
let cess =
yearlyTax * 0.04;

yearlyTax =
yearlyTax + cess;

// MONTHLY TAX
let incomeTax =
yearlyTax / 12;

// DISPLAY
document.getElementById("income_tax").innerText =
incomeTax.toFixed(2);

document.getElementById("income_tax_year").innerText =
yearlyTax.toFixed(2);

    // PF
    let pfContribution =
    actualBasicPay * 0.12;

    document.getElementById("pf_contribution").innerText =
    pfContribution.toFixed(2);

    document.getElementById("pf_year").innerText =
    (pfContribution * 12).toFixed(2);



    // TOTAL DEDUCTIONS
    let totalDeductions =
    pfContribution +
    profTax +
    medicalInsurance +
    sodexoDeduction ;

    document.getElementById("total_deductions").innerText =
    totalDeductions.toFixed(2);

    document.getElementById("total_deductions_year").innerText =
    (totalDeductions * 12).toFixed(2);


    // NET PAY
    let netPay =
    totalEarnings -
    (incomeTax + totalDeductions);

    document.getElementById("net_pay").value =
    netPay.toFixed(2);


    // FORMULA
    document.getElementById("formula_text").innerText =
    `${totalEarnings.toFixed(2)} - (${incomeTax.toFixed(2)} + ${totalDeductions.toFixed(2)}) = ${netPay.toFixed(2)}`;


    // YEAR VALUES
    document.getElementById("basic_pay").value =
actualBasicPay.toFixed(2);
    document.getElementById("basic_year").innerText =
    (actualBasicPay * 12).toFixed(2);

    document.getElementById("meal_year").innerText =
    (mealCoupon * 12).toFixed(2);

    document.getElementById("transport_year").innerText =
    (transport * 12).toFixed(2);

    document.getElementById("prof_tax_year").innerText =
    (profTax * 12).toFixed(2);

    document.getElementById("medical_year").innerText =
    (medicalInsurance * 12).toFixed(2);

    document.getElementById("sodexo_year").innerText =
    (sodexoDeduction * 12).toFixed(2);

}


// ===============================
// SAVE PAYSLIP
// ===============================

async function savePayslip() {

    let data = {

        name:
        document.getElementById("name").value,

        pers_no:
        document.getElementById("pers_no").value,

        designation:
        document.getElementById("designation").value,

        pan:
        document.getElementById("pan").value,

        department:
        document.getElementById("department").value,

        doj:
        document.getElementById("doj").value,

        pay_from:
        document.getElementById("pay_from").value,

        pay_to:
        document.getElementById("pay_to").value,

        paid_days:
        document.getElementById("paid_days").value,

        pf_no:
        document.getElementById("pf_no").value,

        uan:
        document.getElementById("uan").value,

        basic_pay:
        document.getElementById("basic_pay").value,

        hra:
        document.getElementById("hra").innerText,

        meal_coupon:
        document.getElementById("meal_coupon").value,

        total_earnings:
        document.getElementById("total_earnings").innerText,

        income_tax:
        document.getElementById("income_tax").innerText,

        pf_contribution:
        document.getElementById("pf_contribution").innerText,

        prof_tax:
        document.getElementById("prof_tax").value,

        medical_insurance:
        document.getElementById("medical_insurance").value,

        sodexo_deduction:
        document.getElementById("sodexo_deduction").value,

        total_deductions:
        document.getElementById("total_deductions").innerText,

        net_pay:
        document.getElementById("net_pay").value,

        bank_name:
        document.getElementById("bank_name").value,

        bank_account:
        document.getElementById("bank_account").value,

    };

    let response = await fetch("/savePayslip", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(data)

    });

    let result = await response.text();
alert("Employee Payslip Details Successfully Saved");

window.location.href = "database.html";
function downloadPayslip(index){

    const emp =
    JSON.parse(localStorage.getItem("employees")) || [];

    const data = emp[index];

    const { jsPDF } = window.jspdf;

    let doc = new jsPDF("p", "mm", "a4");

    // 🔥 75% scale effect (smaller font + tighter spacing)
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    let lines = [
        "EMPLOYEE PAYSLIP",
        "",
        "Name: " + data.name,
        "Person No: " + data.pers_no,
        "Department: " + data.department,
        "Designation: " + (data.designation || ""),
        "Net Pay: " + data.net_pay
    ];

    let y = 20;

    // 🔥 print line by line (prevents page overflow)
    lines.forEach(line => {
        doc.text(line, 15, y);
        y += 7; // compact spacing = fits 1 page
    });

    doc.save(data.name + "_payslip.pdf");
}
    // LOCAL STORAGE SAVE

let employees =
JSON.parse(localStorage.getItem("employees")) || [];

employees.push(data);

localStorage.setItem(
    "employees",
    JSON.stringify(employees)
);

// OPEN DATABASE PAGE
window.location.href = "database.html";

}


// ===============================
// DATE FORMAT DD/MM/YYYY
// ===============================

function formatDateDDMMYYYY(dateString){

    if(!dateString) return "";

    let date = new Date(dateString);

    let day =
    String(date.getDate()).padStart(2, '0');

    let month =
    String(date.getMonth() + 1).padStart(2, '0');

    let year =
    date.getFullYear();

    return `${day}/${month}/${year}`;
}
// ===============================
// CLEAR FORM
// ===============================

function clearForm(){

    // CLEAR ALL INPUTS
    document.querySelectorAll("input").forEach(input => {

        if(
            input.type !== "button" &&
            input.type !== "submit"
        ){
            input.value = "";
        }

    });

    // CLEAR SELECT
    document.querySelectorAll("select").forEach(select => {

        select.selectedIndex = 0;

    });

    // CLEAR TEXT FIELDS
    document.getElementById("hra").innerText = "0.00";
    document.getElementById("hra_year").innerText = "0.00";

    document.getElementById("total_earnings").innerText = "0.00";
    document.getElementById("total_earnings_year").innerText = "0.00";

    document.getElementById("income_tax").innerText = "0.00";
    document.getElementById("income_tax_year").innerText = "0.00";

    document.getElementById("pf_contribution").innerText = "0.00";
    document.getElementById("pf_year").innerText = "0.00";

    document.getElementById("total_deductions").innerText = "0.00";
    document.getElementById("total_deductions_year").innerText = "0.00";

    document.getElementById("net_pay").value = "";

    document.getElementById("formula_text").innerText =
    "0.00 - (0.00 + 0.00) = 0.00";

    document.getElementById("basic_year").innerText = "0.00";
    document.getElementById("meal_year").innerText = "0.00";
    document.getElementById("transport_year").innerText = "0.00";
    document.getElementById("prof_tax_year").innerText = "0.00";
    document.getElementById("medical_year").innerText = "0.00";
    document.getElementById("sodexo_year").innerText = "0.00";

    document.getElementById("header_month").innerText =
    "For the Month";

}
// ===============================
// EDIT EMPLOYEE
// ===============================

window.onload = function(){

    let editIndex =
    localStorage.getItem("editEmployeeIndex");

    if(editIndex !== null){

        let employees =
        JSON.parse(localStorage.getItem("employees"));

        let emp =
        employees[editIndex];

        // SET VALUES

        document.getElementById("name").value =
        emp.name;

        document.getElementById("pers_no").value =
        emp.pers_no;

        document.getElementById("designation").value =
        emp.designation;

        document.getElementById("department").value =
        emp.department;

        document.getElementById("pan").value =
        emp.pan;

        document.getElementById("uan").value =
        emp.uan;

        document.getElementById("pf_no").value =
        emp.pf_no;

        document.getElementById("basic_pay").value =
        emp.basic_pay;

        document.getElementById("meal_coupon").value =
        emp.meal_coupon;

        document.getElementById("transport_allowance").value =
        emp.transport_allowance;

        document.getElementById("prof_tax").value =
        emp.prof_tax;

        document.getElementById("medical_insurance").value =
        emp.medical_insurance;

        document.getElementById("net_pay").value =
        emp.net_pay;

        calculatePayslip();

        localStorage.removeItem(
            "editEmployeeIndex"
        );
    }
}