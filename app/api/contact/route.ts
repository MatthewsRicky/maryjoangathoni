import { processFetch } from "next/dist/client/components/router-reducer/fetch-server-response";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const enquirySchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name").max(100),
    phone: z
      .string()
      .trim()
      .min(7, "Please enter a valid phone number")
      .max(30),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address")
      .max(254),
    eventType: z.enum(["Wedding", "Private Party"]),
    servicePackage: z.string().optional().default(""),
    eventDate: z.string().optional().default(""),
    guestCount: z.string().optional().default(""),
    message: z
      .string()
      .trim()
      .min(10, "Please provide a little more detail")
      .max(3000),
    website: z.string().optional().default(""),
  })
  .superRefine((data, ctx) => {
    const weddingPackages = [
      "Dream Weaver — Full Package",
      "Magic Touch — Partial Package",
      "Blissful Moments — Day of Coordination",
      "I'm not sure yet — help me choose",
    ];

    const privatePartyPackages = [
      "Eternal Promise — Engagements",
      "Bachelor & Bachelorettes",
      "Anniversaries",
      "I'm not sure yet — help me choose",
    ];

    const allowedPackages =
      data.eventType === "Wedding" ? weddingPackages : privatePartyPackages;

    if (data.servicePackage && !allowedPackages.includes(data.servicePackage)) {
      ctx.addIssue({
        code: "custom",
        path: ["servicePackage"],
        message: "Please select a valid service for your event type",
      });
    }

    if (data.eventDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.eventDate)) {
      ctx.addIssue({
        code: "custom",
        path: ["eventDate"],
        message: "Please enter a valid event date",
      });
    }

    if (data.guestCount) {
      const guests = Number(data.guestCount);

      if (!Number.isInteger(guests) || guests < 1 || guests > 100000) {
        ctx.addIssue({
          code: "custom",
          path: ["guestCount"],
          message: "Please enter a valid guest count",
        });
      }
    }
  });

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = enquirySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          message: "Please check the form fields and try again.",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const enquiry = result.data;

    // Honeypot: silently accept submissions from automated bots.
    if (enquiry.website) {
      return NextResponse.json({ success: true });
    }

    if (
      !process.env.RESEND_API_KEY ||
      !process.env.RESEND_FROM_EMAIL ||
      !process.env.CONTACT_EMAIL
    ) {
      console.error("Contact form email environment variables are missing.");

      return NextResponse.json(
        { message: "The enquiry service is temporarily unavailable." },
        { status: 500 },
      );
    }

    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: [process.env.CONTACT_EMAIL],
      replyTo: enquiry.email,
      subject: `New ${enquiry.eventType} Enquiry — ${enquiry.name}`,
      text: `
NEW EVENT ENQUIRY
=================

CLIENT DETAILS

Name: ${enquiry.name}
Phone: ${enquiry.phone}
Email: ${enquiry.email}

EVENT DETAILS

Event type: ${enquiry.eventType}
Selected service: ${enquiry.servicePackage}
Event date: ${enquiry.eventDate || "Not specified"}
Number of guests: ${enquiry.guestCount || "Not specified"}

MESSAGE

${enquiry.message}

=================
Submitted through the MJ Destination Event Planners website.
      `.trim(),
    });

    if (error) {
      console.error("Resend email error:", error);

      return NextResponse.json(
        { message: "We couldn't send your enquiry. Please try again shortly." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your enquiry has been sent successfully.",
        id: data?.id,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
