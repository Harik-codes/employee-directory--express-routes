import express from "express";
import { Router } from "express";
import {
  getEmployee,
  getEmployees,
  getRandomEmployee,
  addEmployee,
} from "#db/employees";

const employeeRouter = express.Router();

employeeRouter.get("/", (req, res) => {
  const employees = getEmployees();
  res.send(employees);
});

employeeRouter.get("/random", (req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

employeeRouter.get("/:id", (req, res) => {
  const { id } = req.params;

  const employee = getEmployee(+id);

  if (!employee) {
    return res.status(404).send(`Employee #${id} not found.`);
  }

  res.send(employee);
});

employeeRouter.post("/", (req, res, next) => {
  if (!req.body) {
    return res.status(400).send("body not found");
  }
  const { name } = req.body;

  if (!name) {
    return res.status(400).send("name should be provided");
  }
  const newEmployee = addEmployee(name);
  res.status(201).send(newEmployee);
});

export default employeeRouter;
