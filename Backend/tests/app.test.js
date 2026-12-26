import request from "supertest";
import app from "../app.js";

describe("Application Health Check", () => {

    test("Server Should Respond On Root Route", async () => {

        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);

    });

    test("Unknown Route Should Return 404", async () => {

        const response = await request(app).get("/api/this-route-does-not-exist");

        expect(response.statusCode).toBe(404);
        expect(response.body.success).toBe(false);

    });

});
