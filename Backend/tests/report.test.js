import request from "supertest";
import app from "../app.js";

const registerAndLogin = async (overrides = {}) => {

    const user = {
        name: "Test User",
        email: "user@test.com",
        password: "password123",
        phone: "9876543210",
        address: "123 Main Street",
        role: "donor",
        ...overrides
    };

    await request(app).post("/api/auth/register").send(user);

    const res = await request(app)
        .post("/api/auth/login")
        .send({ email: user.email, password: user.password });

    return res.body.token;
};

describe("Reports", () => {

    test("Any logged-in user can view the dashboard report", async () => {

        const token = await registerAndLogin({ email: "donor@test.com", role: "donor" });

        const res = await request(app)
            .get("/api/reports/dashboard")
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty("users");
        expect(res.body).toHaveProperty("donations");
        expect(res.body).toHaveProperty("requests");

    });

    test("A non-admin cannot view the donation report", async () => {

        const token = await registerAndLogin({ email: "donor2@test.com", role: "donor" });

        const res = await request(app)
            .get("/api/reports/donations")
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(403);

    });

    test("An admin can view the donation report", async () => {

        const token = await registerAndLogin({ email: "admin@test.com", role: "admin" });

        const res = await request(app)
            .get("/api/reports/donations")
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);

    });

});
