import { Elysia } from "elysia";
import swagger from "@elysiajs/swagger";
import cors from "@elysiajs/cors";
import { userRoutes } from "./routes/user.routes";
import { productRoutes } from "./routes/product.routes";
import { orderRoutes } from "./routes/order.routes";
import { paymentRoutes } from "./routes/payment.routes";

const app = new Elysia()
  .use(cors({ origin: true, credentials: true }))
  .use(swagger({
    path: "/docs",
    documentation: {
      info: { title: "Elysia Inshoku-ten", version: "1.0" }
    }
  }))
  .get("/", () => "Hello Elysia")
  .use(userRoutes)
  .use(productRoutes)
  .use(orderRoutes)
  .use(paymentRoutes)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);

console.log(`Swagger UI: http://localhost:${app.server!.port}/docs`);
