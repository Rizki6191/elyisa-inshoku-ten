import { Elysia, t } from "elysia";
import { prismaPlugin } from '../plugins/prisma.plugins';

const Payment = t.Object({
    order_id: t.Number(),
    amount: t.Number(),
    status: t.Enum({
        PENDING: "PENDING",
        COMPLETED: "COMPLETED",
        FAILED: "FAILED"
    }, {default: "PENDING"})
})

export const paymentRoutes = new Elysia({ prefix: "/payments", tags: ["payment"] })
    .use(prismaPlugin)
    .get("/", ({prisma}) => prisma.payment.findMany())
    .post("/", ({prisma, body}) => prisma.payment.create({data: body}), {
        body: Payment
    })