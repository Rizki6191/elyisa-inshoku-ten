// src/routes/user.routes.ts
import { Elysia, t } from "elysia";
import { jwt } from "@elysiajs/jwt";
import { prismaPlugin } from "../plugins/prisma.plugins";
import cookie from "@elysiajs/cookie";
import bcrypt from "bcryptjs";

const Register = t.Object({
  name: t.String(),
  email: t.String({ format: "email" }),
  password: t.String({ minLength: 6 })
})

const Login = t.Object({
  email: t.String({ format: "email" }),
  password: t.String({ minLength: 6 })
})

export const userRoutes = new Elysia({ prefix: "/users", tags: ["User"] })
  .use(prismaPlugin)
  .use(cookie())
  .use(jwt({
    name: "jwt",
    secret: process.env.JWT_SECRET!,
    exp: "7d"
  }))

  .post("/register", async ({ prisma, body, status }) => {
    const { name, email, password } = body;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return status(409, {
        success: false,
        message: "Email sudah digunakan"
      });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hash },
      select: { id: true, name: true, email: true, created_at: true }
    });

    return status(201, {
      success: true,
      message: "User berhasil dibuat",
      data: user
    });
  }, {
    body: Register
  })

  .post("/login", async ({ prisma, body, status, jwt }) => {
    const { email, password } = body;

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, name: true, password: true }
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return status(401, {
        success: false,
        message: "Email atau password salah"
      });
    }

    const token = await jwt.sign({ userId: user.id });

    return status(200, {
      success: true,
      message: "Login berhasil",
      data: { token, user: { id: user.id, name: user.name } }
    });
  }, {
      body: Login
  })

  // .get("/me", async ({ jwt, headers, status, prisma }) => {
  //   const token = headers.authorization?.split(" ")?.[1];
  //   if (!token) return status(401, { success: false, message: "Token diperlukan" });

  //   const payload = await jwt.verify(token);
  //   if (!payload) return status(401, { success: false, message: "Token tidak valid" });

  //   const user = await prisma.user.findUnique({
  //     where: { id: payload.userId as number },
  //     select: { id: true, name: true, email: true }
  //   });

  //   if (!user) return status(404, { success: false, message: "User tidak ditemukan" });

  //   return status(200, { success: true, data: user });
  // });