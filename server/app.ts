import { randomUUID } from "node:crypto";
import express, { type ErrorRequestHandler } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import type Database from "better-sqlite3";
import { intakeSchema } from "../src/shared/intake.js";

export function createApp(db: Database.Database) {
  const app = express();
  app.disable("x-powered-by");
  app.use(helmet({ contentSecurityPolicy: false }));
  app.use(express.json({ limit: "16kb" }));

  app.get("/api/health", (_request, response) => {
    response.json({ status: "ok" });
  });

  app.post(
    "/api/service-requests",
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 10,
      standardHeaders: "draft-8",
      legacyHeaders: false,
      message: { message: "Too many requests. Please call the shop for assistance." },
    }),
    (request, response, next) => {
      const parsed = intakeSchema.safeParse(request.body);
      if (!parsed.success) {
        response.status(400).json({
          message: "Please check the request details and try again.",
          errors: parsed.error.issues.map(({ path, message }) => ({
            field: path.join("."),
            message,
          })),
        });
        return;
      }

      const intake = parsed.data;
      const requestId = randomUUID();
      const createdAt = new Date().toISOString();
      try {
        db.prepare(`
          INSERT INTO service_requests (
            request_id, created_at, full_name, email, phone, vehicle_year,
            vehicle, license_plate, mileage, service_date, preferred_time,
            selected_services, notes, replaced_parts, written_estimate,
            additional_repairs, sms_consent
          ) VALUES (
            @requestId, @createdAt, @fullName, @email, @phone, @vehicleYear,
            @vehicle, @licensePlate, @mileage, @serviceDate, @preferredTime,
            @selectedServices, @notes, @replacedParts, @writtenEstimate,
            @additionalRepairs, @smsConsent
          )
        `).run({
          requestId,
          createdAt,
          fullName: intake.fullName,
          email: intake.email,
          phone: intake.phone,
          vehicleYear: intake.vehicleYear,
          vehicle: intake.vehicle,
          licensePlate: intake.licensePlate,
          mileage: intake.mileage,
          serviceDate: intake.serviceDate,
          preferredTime: intake.preferredTime,
          selectedServices: JSON.stringify(intake.selectedServices),
          notes: intake.notes,
          replacedParts: intake.replacedParts,
          writtenEstimate: intake.writtenEstimate,
          additionalRepairs: intake.additionalRepairs,
          smsConsent: intake.smsConsent ? 1 : 0,
        });
      } catch (error) {
        next(error);
        return;
      }

      response.status(201).json({
        message: "Your appointment request has been received.",
        requestId,
      });
    },
  );

  const staticDirectory = process.env.STATIC_DIR;
  if (staticDirectory) {
    app.use(express.static(staticDirectory));
    app.get("/{*path}", (_request, response) => {
      response.sendFile("index.html", { root: staticDirectory });
    });
  }

  const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
    if (error instanceof SyntaxError && "body" in error) {
      response.status(400).json({ message: "The request body must be valid JSON." });
      return;
    }
    if (error instanceof Error && "status" in error) {
      const status = (error as Error & { status?: number }).status;
      if (status === 413) {
        response.status(413).json({ message: "The request is too large. Please shorten the details and try again." });
        return;
      }
      if (status === 400) {
        response.status(400).json({ message: "The request body is invalid." });
        return;
      }
    }
    console.error("Request processing failed.");
    response.status(500).json({ message: "We couldn’t process your request. Please try again or call the shop." });
  };
  app.use(errorHandler);

  return app;
}
