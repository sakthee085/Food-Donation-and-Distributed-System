import request from "supertest";
import app from "../app.js";

const donor = {
    name: "Test Donor",
    email: "donor@test.com",
    password: "password123",
    phone: "9876543210",
    address: "123 Main Street",
    role: "donor"
};

describe("Authentication", () => {

    test("Registers a new user successfully", async () => {

        const res = await request(app)
            .post("/api/auth/register")
            .send(donor);

        expect(res.statusCode).toBe(201);
        expect(res.body.success).toBe(true);
        expect(res.body.user.email).toBe(donor.email);
        expect(res.body.user.password).toBeUndefined();

    });

    test("Rejects registration with an invalid email", async () => {

        const res = await request(app)
            .post("/api/auth/register")
            .send({ ...donor, email: "not-an-email" });

        expect(res.statusCode).toBe(400);
        expect(res.body.success).toBe(false);

    });

    test("Rejects duplicate email registration", async () => {

        await request(app).post("/api/auth/register").send(donor);

        const res = await request(app)
            .post("/api/auth/register")
            .send(donor);

        expect(res.statusCode).toBe(400);

    });

    test("Logs in with correct credentials", async () => {

        await request(app).post("/api/auth/register").send(donor);

        const res = await request(app)
            .post("/api/auth/login")
            .send({ email: donor.email, password: donor.password });

        expect(res.statusCode).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.token).toBeDefined();
        expect(res.body.role).toBe("donor");

    });

    test("Rejects login with the wrong password", async () => {

        await request(app).post("/api/auth/register").send(donor);

        const res = await request(app)
            .post("/api/auth/login")
            .send({ email: donor.email, password: "wrongpassword" });

        expect(res.statusCode).toBe(400);
        expect(res.body.success).toBe(false);

    });

    test("Blocks profile access without a token", async () => {

        const res = await request(app).get("/api/auth/profile");

        expect(res.statusCode).toBe(401);

    });

    test("Allows profile access with a valid token", async () => {

        await request(app).post("/api/auth/register").send(donor);

        const loginRes = await request(app)
            .post("/api/auth/login")
            .send({ email: donor.email, password: donor.password });

        const res = await request(app)
            .get("/api/auth/profile")
            .set("Authorization", `Bearer ${loginRes.body.token}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.user.email).toBe(donor.email);

    });

    test("Blocks admin-only routes for non-admin users", async () => {

        await request(app).post("/api/auth/register").send(donor);

        const loginRes = await request(app)
            .post("/api/auth/login")
            .send({ email: donor.email, password: donor.password });

        const res = await request(app)
            .get("/api/auth/users")
            .set("Authorization", `Bearer ${loginRes.body.token}`);

        expect(res.statusCode).toBe(403);

    });

});
