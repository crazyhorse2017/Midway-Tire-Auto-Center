import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import request from "supertest";
import { createApp } from "../server/app.js";
import { openDatabase } from "../server/database.js";

const db = openDatabase(":memory:");
const app = createApp(db);

before(() => {
  db.exec("DELETE FROM service_requests");
});

after(() => {
  db.close();
});

const validRequest = {
  fullName: "Taylor Driver",
  email: "taylor@example.com",
  phone: "3015550123",
  vehicleYear: "2020",
  vehicle: "Honda Civic",
  selectedServices: ["Oil change"],
};

test("accepts and persists valid service requests", async () => {
  const response = await request(app).post("/api/service-requests").send(validRequest);
  assert.equal(response.status, 201);
  assert.match(response.body.requestId, /^[0-9a-f-]{36}$/i);
  const stored = db.prepare("SELECT full_name, email, phone, selected_services FROM service_requests WHERE request_id = ?")
    .get(response.body.requestId) as {
      full_name: string;
      email: string;
      phone: string;
      selected_services: string;
    } | undefined;
  assert.deepEqual(stored, {
    full_name: "Taylor Driver",
    email: "taylor@example.com",
    phone: "3015550123",
    selected_services: '["Oil change"]',
  });
});

test("rejects malformed or incomplete requests without storing them", async () => {
  const response = await request(app).post("/api/service-requests").send({
    ...validRequest,
    email: "not-an-email",
    selectedServices: [],
  });
  assert.equal(response.status, 400);
  assert.equal(response.body.message, "Please check the request details and try again.");

  const invalidDate = await request(app).post("/api/service-requests").send({
    ...validRequest,
    serviceDate: "2026-02-31",
  });
  assert.equal(invalidDate.status, 400);
  assert.equal(
    (db.prepare("SELECT COUNT(*) AS count FROM service_requests").get() as { count: number }).count,
    1,
  );
});
