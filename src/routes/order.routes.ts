import Elysia, { status, t } from "elysia";
import { prismaPlugin, prisma } from '../plugins/prisma.plugins';
// import { Order } from '../generated/prisma/index';

const Order = t.Object({
   product_id: t.Number(),
   user_id: t.Number(),
   quantity: t.Number(),
   total_price: t.Number()
})

export const orderRoutes = new Elysia({prefix: "/orders", tags: ["Order"]})
    .use(prismaPlugin)
    .get("/", ({prisma}) => prisma.order.findMany())

    .post("/", ({prisma, body}) => prisma.order.create({data: body}), {
        body: Order
    })