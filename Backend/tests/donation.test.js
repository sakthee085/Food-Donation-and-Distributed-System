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

const sampleDonation = {
    foodName: "Rice Packets",
    quantity: 20,
    category: "Grains",
    pickupLocation: "Community Hall, MG Road",
    expiryDate: "2026-12-31"
};

describe("Donations", () => {

    test("A donor can add a donation", async () => {

        const token = await registerAndLogin({ email: "donor1@test.com", role: "donor" });

        const res = await request(app)
            .post("/api/donations")
            .set("Authorization", `Bearer ${token}`)
            .send(sampleDonation);

        expect(res.statusCode).toBe(201);
        expect(res.body.success).toBe(true);
        expect(res.body.donation.foodName).toBe(sampleDonation.foodName);
        expect(res.body.donation.status).toBe("Available");

    });

    test("Rejects a donation missing required fields", async () => {

        const token = await registerAndLogin({ email: "donor2@test.com", role: "donor" });

        const res = await request(app)
            .post("/api/donations")
            .set("Authorization", `Bearer ${token}`)
            .send({ foodName: "Rice Packets" });

        expect(res.statusCode).toBe(400);

    });

    test("A non-donor cannot add a donation", async () => {

        const token = await registerAndLogin({ email: "beneficiary1@test.com", role: "beneficiary" });

        const res = await request(app)
            .post("/api/donations")
            .set("Authorization", `Bearer ${token}`)
            .send(sampleDonation);

        expect(res.statusCode).toBe(403);

    });

    test("Lists all donations for a logged-in user", async () => {

        const donorToken = await registerAndLogin({ email: "donor3@test.com", role: "donor" });

        await request(app)
            .post("/api/donations")
            .set("Authorization", `Bearer ${donorToken}`)
            .send(sampleDonation);

        const res = await request(app)
            .get("/api/donations")
            .set("Authorization", `Bearer ${donorToken}`);

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBe(1);

    });

    test("A donor can update and then delete their own donation", async () => {

        const token = await registerAndLogin({ email: "donor4@test.com", role: "donor" });

        const createRes = await request(app)
            .post("/api/donations")
            .set("Authorization", `Bearer ${token}`)
            .send(sampleDonation);

        const donationId = createRes.body.donation._id;

        const updateRes = await request(app)
            .put(`/api/donations/${donationId}`)
            .set("Authorization", `Bearer ${token}`)
            .send({ quantity: 50 });

        expect(updateRes.statusCode).toBe(200);
        expect(updateRes.body.donation.quantity).toBe(50);

        const deleteRes = await request(app)
            .delete(`/api/donations/${donationId}`)
            .set("Authorization", `Bearer ${token}`);

        expect(deleteRes.statusCode).toBe(200);

        const getRes = await request(app)
            .get(`/api/donations/${donationId}`)
            .set("Authorization", `Bearer ${token}`);

        expect(getRes.statusCode).toBe(404);

    });

    test("A donor cannot update another donor's donation", async () => {

        const ownerToken = await registerAndLogin({ email: "owner@test.com", role: "donor" });
        const otherToken = await registerAndLogin({ email: "other@test.com", role: "donor" });

        const createRes = await request(app)
            .post("/api/donations")
            .set("Authorization", `Bearer ${ownerToken}`)
            .send(sampleDonation);

        const donationId = createRes.body.donation._id;

        const res = await request(app)
            .put(`/api/donations/${donationId}`)
            .set("Authorization", `Bearer ${otherToken}`)
            .send({ quantity: 99 });

        expect(res.statusCode).toBe(403);

    });

});
