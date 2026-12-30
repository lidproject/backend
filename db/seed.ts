import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "../src/infra/prisma/generated/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.POSTGRES_DATABASE_URL }),
});

const permissions = [
  "service:create",
  "service:update",
  "service:delete",
  "service-users:update",
  "service-locations:update",
  "service-category:create",
  "service-category:update",
  "service-category:delete",
  "service:avatar",

  "schedule:create",
  "schedule:all",
  "schedule:first",
  "schedule:update",
  "schedule:delete",

  "location:create",
  "locations:read",
  "location:read",
  "location:update",
  "location:users",
  "location:user",
  "location:delete",
  "location:services",

  "employee:invite",
  "employee/register",
  "employee:update",
  "employee:delete",
  "employee:schedule",
  "employees:read",
  "employee:change-password",

  "user-find:email",
  "user-check:location",

  "company-customer:create",
  "company-customers:read",
  "company-customer:read",
  "company-customer-bookings:read",
  "company-customer:check",
  "company:create",
  "company-logo:upload",
  "company:update",

  "booking:create",
  "bookings:read",
  "booking-detail:read",
  "booking-customer-detail:read",
  "order-customer-detail:read",
  "booking:update",
  "booking:status",
  "booking:delete",
  "bookings:write",

  "directory:employees",
  "directory:locations",
  "directory:services",
  "directory:location-employees",
  "directory:location-services",
  "directory:customers",
  "directory:employee-schedule",

  "orders:read",
  "order-detail:read",
  "orders:write",
  "orders:draft",
  "orders:cancel",
  "orders:refund",
  "orders:calculate",

  "invoice:download",
  "invoices:read",

  "transactions:write",
  "transactions:create",
  "transactions:delete",
  "transactions-category:create",
  "transactions-category:update",
  "transactions-category:write",
  "transactions-category:delete",
] as const;

type Permission = (typeof permissions)[number];

const employeePermissions: Permission[] = [
  "schedule:create",
  "schedule:all",
  "schedule:first",
  "schedule:update",

  "locations:read",
  "location:read",

  "employees:read",

  "company-customer:read",

  "booking:create",
  "bookings:read",
  "booking-detail:read",
  "booking:update",
  "booking:status",

  // test
  "directory:employees",
  "directory:locations",
  "directory:services",
  "directory:location-employees",
  "directory:location-services",

  "invoice:download",
];

const ROLE_PRESETS: Record<string, readonly Permission[]> = {
  owner: permissions,
  employee: employeePermissions,
};

const TRANSACTION_CATEGORIES: Prisma.TransactionCategoryCreateManyInput[] = [
  { name: "Возврат", mark: "red", type: "system", icon: "undo" },
  { name: "Доход", mark: "green", type: "system", icon: "coin" },
  { name: "Доход от услуги", mark: "green", type: "system", icon: "coin" },
];

const main = async () => {
  await prisma.permission.createMany({
    data: permissions.map((name) => ({ name })),
    skipDuplicates: true,
  });

  for (const [name, preset] of Object.entries(ROLE_PRESETS)) {
    const connect = preset.map((permission) => ({ name: permission }));

    await prisma.role.upsert({
      where: { name },
      create: { name, permissions: { connect } },
      update: { permissions: { connect } },
    });
  }

  const existing = await prisma.transactionCategory.findMany({
    where: { companyId: null },
    select: { name: true, type: true },
  });
  const keys = new Set(existing.map((c) => `${c.name}:${c.type}`));

  await prisma.transactionCategory.createMany({
    data: TRANSACTION_CATEGORIES.filter((c) => !keys.has(`${c.name}:${c.type}`)),
  });

  console.log("Seed completed");
};

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
