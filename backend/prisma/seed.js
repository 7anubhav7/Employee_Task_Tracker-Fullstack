const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");

  // Clear existing data
  await prisma.task.deleteMany();
  await prisma.employee.deleteMany();

  // Create employees
  const employees = await prisma.employee.createMany({
    data: [
      {
        name: "Alice Johnson",
        email: "alice.johnson@company.com",
        position: "Software Engineer",
        department: "Engineering",
      },
      {
        name: "Bob Smith",
        email: "bob.smith@company.com",
        position: "Product Manager",
        department: "Product",
      },
      {
        name: "Carol Davis",
        email: "carol.davis@company.com",
        position: "UX Designer",
        department: "Design",
      },
      {
        name: "David Wilson",
        email: "david.wilson@company.com",
        position: "DevOps Engineer",
        department: "Engineering",
      },
      {
        name: "Eva Brown",
        email: "eva.brown@company.com",
        position: "QA Engineer",
        department: "Quality Assurance",
      },
    ],
  });

  console.log("Created employees");

  // Get created employees to assign tasks
  const allEmployees = await prisma.employee.findMany();

  // Create tasks
  const tasks = await prisma.task.createMany({
    data: [
      {
        title: "Implement user authentication",
        description: "Add login and registration functionality",
        status: "COMPLETED",
        priority: "HIGH",
        dueDate: new Date("2024-02-15"),
        employeeId: allEmployees[0].id,
      },
      {
        title: "Design dashboard mockups",
        description: "Create wireframes for the admin dashboard",
        status: "IN_PROGRESS",
        priority: "MEDIUM",
        dueDate: new Date("2024-02-20"),
        employeeId: allEmployees[2].id,
      },
      {
        title: "Write API documentation",
        description: "Document all backend endpoints",
        status: "PENDING",
        priority: "MEDIUM",
        dueDate: new Date("2024-02-25"),
        employeeId: allEmployees[1].id,
      },
      {
        title: "Setup CI/CD pipeline",
        description: "Configure automated deployment",
        status: "IN_PROGRESS",
        priority: "HIGH",
        dueDate: new Date("2024-02-18"),
        employeeId: allEmployees[3].id,
      },
      {
        title: "Write unit tests",
        description: "Cover all critical components with tests",
        status: "PENDING",
        priority: "MEDIUM",
        dueDate: new Date("2024-02-28"),
        employeeId: allEmployees[4].id,
      },
      {
        title: "Database optimization",
        description: "Optimize slow queries and add indexes",
        status: "PENDING",
        priority: "LOW",
        dueDate: new Date("2024-03-01"),
        employeeId: allEmployees[3].id,
      },
      {
        title: "Mobile responsive design",
        description: "Ensure UI works well on mobile devices",
        status: "COMPLETED",
        priority: "HIGH",
        dueDate: new Date("2024-02-10"),
        employeeId: allEmployees[2].id,
      },
      {
        title: "User feedback analysis",
        description: "Analyze and prioritize user feedback",
        status: "IN_PROGRESS",
        priority: "MEDIUM",
        dueDate: new Date("2024-02-22"),
        employeeId: allEmployees[1].id,
      },
    ],
  });

  console.log("Created tasks");
  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error during seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
