const express = require("express");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const router = express.Router();

// Get dashboard summary
router.get("/summary", async (req, res) => {
  try {
    // Get total counts
    const totalEmployees = await prisma.employee.count();
    const totalTasks = await prisma.task.count();

    // Get task counts by status
    const tasksByStatus = await prisma.task.groupBy({
      by: ["status"],
      _count: {
        id: true,
      },
    });

    // Get task counts by priority
    const tasksByPriority = await prisma.task.groupBy({
      by: ["priority"],
      _count: {
        id: true,
      },
    });

    // Calculate completion rate
    const completedTasks =
      tasksByStatus.find((item) => item.status === "COMPLETED")?._count.id || 0;
    const completionRate =
      totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    // Get recent tasks
    const recentTasks = await prisma.task.findMany({
      take: 5,
      include: {
        employee: {
          select: {
            name: true,
            department: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Get employees with most tasks
    const employeesWithTaskCounts = await prisma.employee.findMany({
      include: {
        _count: {
          select: {
            tasks: true,
          },
        },
      },
      orderBy: {
        tasks: {
          _count: "desc",
        },
      },
      take: 5,
    });

    const summary = {
      totals: {
        employees: totalEmployees,
        tasks: totalTasks,
        completionRate: Math.round(completionRate * 100) / 100, // Round to 2 decimal places
      },
      tasksByStatus: tasksByStatus.reduce((acc, item) => {
        acc[item.status] = item._count.id;
        return acc;
      }, {}),
      tasksByPriority: tasksByPriority.reduce((acc, item) => {
        acc[item.priority] = item._count.id;
        return acc;
      }, {}),
      recentTasks,
      topEmployees: employeesWithTaskCounts.map((emp) => ({
        id: emp.id,
        name: emp.name,
        department: emp.department,
        taskCount: emp._count.tasks,
      })),
    };

    res.json(summary);
  } catch (error) {
    console.error("Error fetching dashboard summary:", error);
    res.status(500).json({ error: "Failed to fetch dashboard summary" });
  }
});

module.exports = router;
