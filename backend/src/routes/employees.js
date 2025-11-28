const express = require("express");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const router = express.Router();

// Get all employees with their tasks
router.get("/", async (req, res) => {
  try {
    const employees = await prisma.employee.findMany({
      include: {
        tasks: {
          orderBy: {
            createdAt: "desc",
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    });
    res.json(employees);
  } catch (error) {
    console.error("Error fetching employees:", error);
    res.status(500).json({ error: "Failed to fetch employees" });
  }
});

// Get employee by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await prisma.employee.findUnique({
      where: { id: parseInt(id) },
      include: {
        tasks: {
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });

    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    console.error("Error fetching employee:", error);
    res.status(500).json({ error: "Failed to fetch employee" });
  }
});

// Create new employee
router.post("/", async (req, res) => {
  try {
    const { name, email, position, department } = req.body;

    if (!name || !email || !position || !department) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const employee = await prisma.employee.create({
      data: {
        name,
        email,
        position,
        department,
      },
    });

    res.status(201).json(employee);
  } catch (error) {
    console.error("Error creating employee:", error);
    if (error.code === "P2002") {
      return res.status(400).json({ error: "Email already exists" });
    }
    res.status(500).json({ error: "Failed to create employee" });
  }
});

// Update employee
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, position, department } = req.body;

    if (!name || !email || !position || !department) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const employee = await prisma.employee.update({
      where: { id: parseInt(id) },
      data: {
        name,
        email,
        position,
        department,
      },
    });

    res.json(employee);
  } catch (error) {
    console.error("Error updating employee:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Employee not found" });
    }
    res.status(500).json({ error: "Failed to update employee" });
  }
});

// Delete employee
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.employee.delete({
      where: { id: parseInt(id) },
    });

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting employee:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Employee not found" });
    }
    res.status(500).json({ error: "Failed to delete employee" });
  }
});

module.exports = router;
