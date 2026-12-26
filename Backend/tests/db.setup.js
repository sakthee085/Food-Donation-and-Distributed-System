import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongoServer;

// Start a fresh in-memory MongoDB instance before any test in this file runs.
beforeAll(async () => {

    mongoServer = await MongoMemoryServer.create();

    const uri = mongoServer.getUri();

    await mongoose.connect(uri);

});

// Wipe all collections between individual tests so they stay isolated.
afterEach(async () => {

    const collections = mongoose.connection.collections;

    for (const key in collections) {
        await collections[key].deleteMany({});
    }

});

// Tear everything down once the test file is done.
afterAll(async () => {

    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();

    if (mongoServer) {
        await mongoServer.stop();
    }

});
