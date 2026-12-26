import request from "supertest";
import app from "../app.js";

const registerAndLogin = async (overrides = {}) => {

    const user = {
        name: "Test User",
        email: "user@test.com",
        password: "password123",
        phone: "9876543210",
        address: "123 Main Street",
        role: "beneficiary",
        ...overrides
    };

    await request(app).post("/api/auth/register").send(user);

    const res = await request(app)
        .post("/api/auth/login")
        .send({ email: user.email, password: user.password });

    return res.body.token;
};

const sampleRequest = {
    foodType: "Cooked Meals",
    quantity: 10,
    address: "Shelter Home, 2nd Cross Street"
};

describe("Food Requests", () => {

    test("A beneficiary can create a food request", async () => {

        const token = await registerAndLogin({ email: "beneficiary1@test.com", role: "beneficiary" });

        const res = await request(app)
            .post("/api/requests")
            .set("Authorization", `Bearer ${token}`)
            .send(sampleRequest);

        expect(res.statusCode).toBe(201);
        expect(res.body.success).toBe(true);
        expect(res.body.request.status).toBe("Pending");

    });

    test("A non-beneficiary cannot create a food request", async () => {

        const token = await registerAndLogin({ email: "volunteer1@test.com", role: "volunteer" });

        const res = await request(app)
            .post("/api/requests")
            .set("Authorization", `Bearer ${token}`)
            .send(sampleRequest);

        expect(res.statusCode).toBe(403);

    });

    test("A volunteer can accept and then update a request's status", async () => {

        const beneficiaryToken = await registerAndLogin({ email: "beneficiary2@test.com", role: "beneficiary" });
        const volunteerToken = await registerAndLogin({ email: "volunteer2@test.com", role: "volunteer" });

        const createRes = await request(app)
            .post("/api/requests")
            .set("Authorization", `Bearer ${beneficiaryToken}`)
            .send(sampleRequest);

        const requestId = createRes.body.request._id;

        const assignRes = await request(app)
            .put(`/api/requests/${requestId}/assign`)
            .set("Authorization", `Bearer ${volunteerToken}`);

        expect(assignRes.statusCode).toBe(200);
        expect(assignRes.body.request.status).toBe("Assigned");

        const statusRes = await request(app)
            .put(`/api/requests/${requestId}`)
            .set("Authorization", `Bearer ${volunteerToken}`)
            .send({ status: "Delivered" });

        expect(statusRes.statusCode).toBe(200);
        expect(statusRes.body.request.status).toBe("Delivered");

    });

    test("Only an admin can delete a request", async () => {

        const beneficiaryToken = await registerAndLogin({ email: "beneficiary3@test.com", role: "beneficiary" });
        const adminToken = await registerAndLogin({ email: "admin1@test.com", role: "admin" });

        const createRes = await request(app)
            .post("/api/requests")
            .set("Authorization", `Bearer ${beneficiaryToken}`)
            .send(sampleRequest);

        const requestId = createRes.body.request._id;

        const forbiddenRes = await request(app)
            .delete(`/api/requests/${requestId}`)
            .set("Authorization", `Bearer ${beneficiaryToken}`);

        expect(forbiddenRes.statusCode).toBe(403);

        const deleteRes = await request(app)
            .delete(`/api/requests/${requestId}`)
            .set("Authorization", `Bearer ${adminToken}`);

        expect(deleteRes.statusCode).toBe(200);

    });

});
