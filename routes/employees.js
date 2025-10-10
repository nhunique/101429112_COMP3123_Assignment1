const express = require("express");
const routerEmp = express.Router();
const EmployeeModel = require("../models/employee"); 

// Middleware
routerEmp.use(express.json());

/**
 * @route   GET /api/v1/emp/employees
 * @desc    List all employees
 * @status  200
 */
routerEmp.get("/employees", async (req, res) => {
  try {
    const employees = await EmployeeModel.find();
    res.status(200).json({
      status: true,
      message: "Employees fetched successfully",
      count: employees.length,
      data: employees,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: false, message: "Server Error" });
  }
});

/**
 * @route   POST /api/v1/emp/employees
 * @desc    Create a new employee
 * @status  201
 */
routerEmp.post("/employees", async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      position,
      salary,
      date_of_joining,
      department,
    } = req.body;

    // validation
    if (!first_name || !last_name || !email || !position || !salary || !date_of_joining) {
      return res.status(400).json({ status: false, message: "Missing required fields" });
    }

    // Check if employee with same email exists
    const existingEmployee = await EmployeeModel.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ status: false, message: "Employee with this email already exists" });
    }

    const newEmployee = new EmployeeModel({
      first_name,
      last_name,
      email,
      position,
      salary,
      date_of_joining,
      department,
      created_at: new Date(),
    });

    await newEmployee.save();

    res.status(201).json({
      status: true,
      message: "Employee created successfully",
      data: newEmployee,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: false, message: "Server Error" });
  }
});

/**
 * @route   GET /api/v1/emp/employees/:eid
 * @desc    Get one employee by ID
 * @status  200
 */
routerEmp.get("/employees/:eid", async (req, res) => {
  try {
    const { eid } = req.params;
    const employee = await EmployeeModel.findById(eid);

    if (!employee) {
      return res.status(404).json({ status: false, message: "Employee not found" });
    }

    res.status(200).json({
      status: true,
      message: "Employee fetched successfully",
      data: employee,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: false, message: "Server Error" });
  }
});

/**
 * @route   PUT /api/v1/emp/employees/:eid
 * @desc    Update an employee by ID
 * @status  200
 */
routerEmp.put("/employees/:eid", async (req, res) => {
  try {
    const { eid } = req.params;

    const updatedEmployee = await EmployeeModel.findByIdAndUpdate(
      eid,
      { ...req.body, updated_at: new Date() },
      { new: true, runValidators: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({ status: false, message: "Employee not found" });
    }

    res.status(200).json({
      status: true,
      message: "Employee updated successfully",
      data: updatedEmployee,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: false, message: "Server Error" });
  }
});

/**
 * @route   DELETE /api/v1/emp/employees?eid=xxx
 * @desc    Delete an employee by ID (query param)
 * @status  204
 */
routerEmp.delete("/employees", async (req, res) => {
  try {
    const { eid } = req.query;
    if (!eid) {
      return res.status(400).json({ status: false, message: "Missing eid query parameter" });
    }

    const deletedEmployee = await EmployeeModel.findByIdAndDelete(eid);

    if (!deletedEmployee) {
      return res.status(404).json({ status: false, message: "Employee not found" });
    }

    res.status(204).send(); // 204 = no content
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: false, message: "Server Error" });
  }
});

module.exports = routerEmp;
