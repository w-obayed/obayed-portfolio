import type { ContactInquiryInput } from "@/lib/contact-schema";
import type { ProjectInquiryInput } from "@/lib/project-inquiry-schema";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function buildBusinessInquiryEmail(data: ContactInquiryInput) {
  const safeService = sanitizeHeaderLine(data.serviceInterest);
  const subject = `New Project Inquiry — ${safeService}`;

  const rows: Array<[string, string]> = [
    ["Name", data.name],
    ["Business Name", data.businessName || "Not provided"],
    ["Email", data.email],
    ["Phone", data.phone || "Not provided"],
    ["Current Website", data.websiteUrl || "Not provided"],
    ["Service Interest", data.serviceInterest],
    ["Service Areas", data.serviceAreas || "Not provided"],
  ];

  const htmlRows = rows
    .map(
      ([label, val]) =>
        `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #262626;color:#a3a3a3;font-family:monospace;font-size:12px;width:160px;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #262626;color:#f5f5f0;font-size:14px;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="background:#080808;color:#f5f5f0;padding:24px;font-family:Inter,Arial,sans-serif;">
      <div style="max-width:600px;margin:0 auto;border:1px solid #262626;background:#151515;padding:24px;">
        <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.14em;color:#168cff;text-transform:uppercase;">
          New Project Inquiry
        </p>
        <h1 style="margin:0 0 20px;font-size:20px;color:#f5f5f0;">
          ${escapeHtml(safeService)}
        </h1>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
          ${htmlRows}
        </table>
        <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.12em;color:#a3a3a3;text-transform:uppercase;">
          Project Details
        </p>
        <div style="padding:14px;border:1px solid #262626;background:#080808;color:#f5f5f0;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.projectDetails)}</div>
      </div>
    </div>
  `.trim();

  const text = [
    `NEW PROJECT INQUIRY — ${safeService}`,
    "",
    ...rows.map(([label, val]) => `${label}: ${val}`),
    "",
    "Project Details:",
    data.projectDetails,
  ].join("\n");

  return { subject, html, text };
}

export function buildProjectInquiryEmail(data: ProjectInquiryInput) {
  const safeName = sanitizeHeaderLine(data.fullName);
  const safeBudget = sanitizeHeaderLine(data.estimatedBudget);
  const subject = `New Project Inquiry — ${safeName} (${safeBudget})`;

  const rows: Array<[string, string]> = [
    ["Full Name", data.fullName],
    ["Work Email", data.workEmail],
    ["Phone Number", data.phoneNumber || "Not provided"],
    ["Company Name", data.companyName || "Not provided"],
    ["Current Website", data.currentWebsiteUrl || "Not provided"],
    ["Website Status", data.hasCurrentWebsite || "Not provided"],
    ["Services Interested In", data.services.join(", ")],
    ["Reference Websites", data.referenceWebsites || "Not provided"],
    ["Estimated Budget", data.estimatedBudget],
    ["Target Start Timeline", data.startTimeline],
    ["Engagement Type", data.engagementType || "Not provided"],
    [
      "Requested Discovery Call",
      `${data.preferredMeetingDate} at ${data.preferredMeetingTime} (${data.timeZone}) via ${data.meetingPlatform} — pending email confirmation`,
    ],
  ];

  const htmlRows = rows
    .map(
      ([label, val]) =>
        `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #262626;color:#a3a3a3;font-family:monospace;font-size:12px;width:185px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #262626;color:#f5f5f0;font-size:14px;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="background:#080808;color:#f5f5f0;padding:24px;font-family:Inter,Arial,sans-serif;">
      <div style="max-width:640px;margin:0 auto;border:1px solid #262626;background:#151515;padding:24px;">
        <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.14em;color:#168cff;text-transform:uppercase;">
          New 4-Step Project Inquiry
        </p>
        <h1 style="margin:0 0 20px;font-size:20px;color:#f5f5f0;">
          ${escapeHtml(safeName)} — ${escapeHtml(safeBudget)}
        </h1>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
          ${htmlRows}
        </table>
        <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.12em;color:#a3a3a3;text-transform:uppercase;">
          Project Description
        </p>
        <div style="padding:14px;border:1px solid #262626;background:#080808;color:#f5f5f0;font-size:14px;line-height:1.6;white-space:pre-wrap;margin-bottom:16px;">${escapeHtml(data.projectDescription)}</div>
        ${
          data.additionalInfo
            ? `<p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.12em;color:#a3a3a3;text-transform:uppercase;">Additional Information</p>
               <div style="padding:14px;border:1px solid #262626;background:#080808;color:#f5f5f0;font-size:14px;line-height:1.6;white-space:pre-wrap;margin-bottom:16px;">${escapeHtml(data.additionalInfo)}</div>`
            : ""
        }
        ${
          data.callTopics
            ? `<p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.12em;color:#a3a3a3;text-transform:uppercase;">Discovery Call Topics</p>
               <div style="padding:14px;border:1px solid #262626;background:#080808;color:#f5f5f0;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.callTopics)}</div>`
            : ""
        }
      </div>
    </div>
  `.trim();

  const text = [
    `NEW PROJECT INQUIRY — ${safeName} (${safeBudget})`,
    "",
    ...rows.map(([label, val]) => `${label}: ${val}`),
    "",
    "Project Description:",
    data.projectDescription,
    ...(data.additionalInfo
      ? ["", "Additional Information:", data.additionalInfo]
      : []),
    ...(data.callTopics ? ["", "Discovery Call Topics:", data.callTopics] : []),
  ].join("\n");

  return { subject, html, text };
}

export function buildProjectInquiryConfirmationEmail(
  data: ProjectInquiryInput,
  agencyName: string
) {
  const safeAgency = sanitizeHeaderLine(agencyName);
  const subject = `We received your project inquiry — ${safeAgency}`;

  const html = `
    <div style="background:#080808;color:#f5f5f0;padding:24px;font-family:Inter,Arial,sans-serif;">
      <div style="max-width:560px;margin:0 auto;border:1px solid #262626;background:#151515;padding:24px;">
        <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.14em;color:#168cff;text-transform:uppercase;">
          ${escapeHtml(safeAgency)}
        </p>
        <h1 style="margin:0 0 14px;font-size:20px;color:#f5f5f0;">
          Thank You for Your Inquiry
        </h1>
        <p style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#d4d4d4;">
          Hi ${escapeHtml(data.fullName)},
        </p>
        <p style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#d4d4d4;">
          I've received your project details. I'll review your inquiry and get back to you by email to discuss the next steps and confirm your discovery call request (${escapeHtml(data.preferredMeetingDate)} at ${escapeHtml(data.preferredMeetingTime)} ${escapeHtml(data.timeZone)} via ${escapeHtml(data.meetingPlatform)}).
        </p>
        <p style="margin:0;font-family:monospace;font-size:12px;color:#a3a3a3;">
          Selected services: ${escapeHtml(data.services.join(", "))}
        </p>
      </div>
    </div>
  `.trim();

  const text = [
    `Hi ${data.fullName},`,
    "",
    `I've received your project details. I'll review your inquiry and get back to you by email to discuss the next steps and confirm your discovery call request (${data.preferredMeetingDate} at ${data.preferredMeetingTime} ${data.timeZone} via ${data.meetingPlatform}).`,
    "",
    `Selected services: ${data.services.join(", ")}`,
    `— ${safeAgency}`,
  ].join("\n");

  return { subject, html, text };
}

export function buildCustomerConfirmationEmail(
  data: ContactInquiryInput,
  agencyName: string
) {
  const safeAgency = sanitizeHeaderLine(agencyName);
  const subject = `We received your project inquiry — ${safeAgency}`;

  const html = `
    <div style="background:#080808;color:#f5f5f0;padding:24px;font-family:Inter,Arial,sans-serif;">
      <div style="max-width:560px;margin:0 auto;border:1px solid #262626;background:#151515;padding:24px;">
        <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.14em;color:#168cff;text-transform:uppercase;">
          ${escapeHtml(safeAgency)}
        </p>
        <h1 style="margin:0 0 14px;font-size:20px;color:#f5f5f0;">
          Inquiry Received
        </h1>
        <p style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#d4d4d4;">
          Hi ${escapeHtml(data.name)},
        </p>
        <p style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#d4d4d4;">
          Thank you. Your inquiry has been received. We will review the details and get back to you.
        </p>
        <p style="margin:0;font-family:monospace;font-size:12px;color:#a3a3a3;">
          Selected focus: ${escapeHtml(data.serviceInterest)}
        </p>
      </div>
    </div>
  `.trim();

  const text = [
    `Hi ${data.name},`,
    "",
    "Thank you. Your inquiry has been received. We will review the details and get back to you.",
    "",
    `Selected focus: ${data.serviceInterest}`,
    `— ${safeAgency}`,
  ].join("\n");

  return { subject, html, text };
}

export function buildProjectInquiryEmail(data: ProjectInquiryInput) {
  const safeName = sanitizeHeaderLine(data.fullName);
  const safeBudget = sanitizeHeaderLine(data.estimatedBudget);
  const subject = `New Project Inquiry — ${safeName} (${safeBudget})`;

  const rows: Array<[string, string]> = [
    ["Full Name", data.fullName],
    ["Work Email", data.workEmail],
    ["Phone Number", data.phoneNumber || "Not provided"],
    ["Company Name", data.companyName || "Not provided"],
    ["Current Website", data.currentWebsiteUrl || "Not provided"],
    ["Website Status", data.hasCurrentWebsite || "Not provided"],
    ["Services Interested In", data.services.join(", ")],
    ["Reference Websites", data.referenceWebsites || "Not provided"],
    ["Estimated Budget", data.estimatedBudget],
    ["Target Start Timeline", data.startTimeline],
    ["Engagement Type", data.engagementType || "Not provided"],
    [
      "Requested Discovery Call",
      `${data.preferredMeetingDate} at ${data.preferredMeetingTime} (${data.timeZone}) via ${data.meetingPlatform} — pending email confirmation`,
    ],
  ];

  const htmlRows = rows
    .map(
      ([label, val]) =>
        `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #262626;color:#a3a3a3;font-family:monospace;font-size:12px;width:185px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #262626;color:#f5f5f0;font-size:14px;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="background:#080808;color:#f5f5f0;padding:24px;font-family:Inter,Arial,sans-serif;">
      <div style="max-width:640px;margin:0 auto;border:1px solid #262626;background:#151515;padding:24px;">
        <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.14em;color:#168cff;text-transform:uppercase;">
          New 4-Step Project Inquiry
        </p>
        <h1 style="margin:0 0 20px;font-size:20px;color:#f5f5f0;">
          ${escapeHtml(safeName)} — ${escapeHtml(safeBudget)}
        </h1>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
          ${htmlRows}
        </table>
        <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.12em;color:#a3a3a3;text-transform:uppercase;">
          Project Description
        </p>
        <div style="padding:14px;border:1px solid #262626;background:#080808;color:#f5f5f0;font-size:14px;line-height:1.6;white-space:pre-wrap;margin-bottom:16px;">${escapeHtml(data.projectDescription)}</div>
        ${
          data.additionalInfo
            ? `<p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.12em;color:#a3a3a3;text-transform:uppercase;">Additional Information</p>
               <div style="padding:14px;border:1px solid #262626;background:#080808;color:#f5f5f0;font-size:14px;line-height:1.6;white-space:pre-wrap;margin-bottom:16px;">${escapeHtml(data.additionalInfo)}</div>`
            : ""
        }
        ${
          data.callTopics
            ? `<p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.12em;color:#a3a3a3;text-transform:uppercase;">Discovery Call Topics</p>
               <div style="padding:14px;border:1px solid #262626;background:#080808;color:#f5f5f0;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.callTopics)}</div>`
            : ""
        }
      </div>
    </div>
  `.trim();

  const text = [
    `NEW PROJECT INQUIRY — ${safeName} (${safeBudget})`,
    "",
    ...rows.map(([label, val]) => `${label}: ${val}`),
    "",
    "Project Description:",
    data.projectDescription,
    ...(data.additionalInfo
      ? ["", "Additional Information:", data.additionalInfo]
      : []),
    ...(data.callTopics ? ["", "Discovery Call Topics:", data.callTopics] : []),
  ].join("\n");

  return { subject, html, text };
}

export function buildProjectInquiryConfirmationEmail(
  data: ProjectInquiryInput,
  agencyName: string
) {
  const safeAgency = sanitizeHeaderLine(agencyName);
  const subject = `We received your project inquiry — ${safeAgency}`;

  const html = `
    <div style="background:#080808;color:#f5f5f0;padding:24px;font-family:Inter,Arial,sans-serif;">
      <div style="max-width:560px;margin:0 auto;border:1px solid #262626;background:#151515;padding:24px;">
        <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.14em;color:#168cff;text-transform:uppercase;">
          ${escapeHtml(safeAgency)}
        </p>
        <h1 style="margin:0 0 14px;font-size:20px;color:#f5f5f0;">
          Thank You for Your Inquiry
        </h1>
        <p style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#d4d4d4;">
          Hi ${escapeHtml(data.fullName)},
        </p>
        <p style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#d4d4d4;">
          I've received your project details. I'll review your inquiry and get back to you by email to discuss the next steps and confirm your discovery call request (${escapeHtml(data.preferredMeetingDate)} at ${escapeHtml(data.preferredMeetingTime)} ${escapeHtml(data.timeZone)} via ${escapeHtml(data.meetingPlatform)}).
        </p>
        <p style="margin:0;font-family:monospace;font-size:12px;color:#a3a3a3;">
          Selected services: ${escapeHtml(data.services.join(", "))}
        </p>
      </div>
    </div>
  `.trim();

  const text = [
    `Hi ${data.fullName},`,
    "",
    `I've received your project details. I'll review your inquiry and get back to you by email to discuss the next steps and confirm your discovery call request (${data.preferredMeetingDate} at ${data.preferredMeetingTime} ${data.timeZone} via ${data.meetingPlatform}).`,
    "",
    `Selected services: ${data.services.join(", ")}`,
    `— ${safeAgency}`,
  ].join("\n");

  return { subject, html, text };
}
