// src/routes/user.routes.ts
import { Elysia, t } from "elysia";
import { prismaPlugin } from "../plugins/prisma.plugins";

const Product = t.Object({
  name: t.String(),
  description: t.String(),
  price: t.Integer(),
  image: t.String(),
})

export const productRoutes = new Elysia({ prefix: "/products", tags: ["Product"] })
  .use(prismaPlugin)
  .get("/", async ({prisma}) => await prisma.product.findMany(), {
    detail: {tags: ["Products"], summary: "list all product"}
  })
  .post(
    "/",
    ({ prisma, body }) => prisma.product.create({ data: body }),
    {
      body: Product,
      detail: { tags: ["Products"], summary: "Create new product" },
    }
  );