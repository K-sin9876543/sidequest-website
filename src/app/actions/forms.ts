"use server";

import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { sendAdminNotification } from "@/lib/resend";
import { formStr, type FormActionState } from "@/lib/forms";

const GENERIC_ERROR = "Something went wrong on our end — please try again in a moment.";

export async function submitEmailSignup(
  _prevState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  const name = formStr(formData, "name");
  const school = formStr(formData, "school");
  const email = formStr(formData, "email");

  if (!name || !school || !email) {
    return { status: "error", message: "Name, school, and email are required." };
  }

  const { error } = await getSupabaseAdmin()
    .from("email_signups")
    .insert({
      name,
      school,
      email,
      phone: formStr(formData, "phone") || null,
      instagram: formStr(formData, "instagram") || null,
    });

  if (error) {
    console.error("submitEmailSignup", error);
    return { status: "error", message: GENERIC_ERROR };
  }

  await sendAdminNotification("New email/SMS signup", [
    ["Name", name],
    ["School", school],
    ["Email", email],
    ["Phone", formStr(formData, "phone")],
    ["Instagram", formStr(formData, "instagram")],
  ]);

  return { status: "success", message: "You're on the list — we'll be in touch soon." };
}

export async function submitChapterApplication(
  _prevState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  const fullName = formStr(formData, "name");
  const school = formStr(formData, "school");
  const email = formStr(formData, "email");

  if (!fullName || !school || !email) {
    return { status: "error", message: "Name, school, and email are required." };
  }

  const { error } = await getSupabaseAdmin()
    .from("chapter_applications")
    .insert({
      full_name: fullName,
      school,
      email,
      year: formStr(formData, "year") || null,
      instagram: formStr(formData, "instagram") || null,
      phone: formStr(formData, "phone") || null,
      involvement: formStr(formData, "involvement") || null,
      experience: formStr(formData, "experience") || null,
      why: formStr(formData, "why") || null,
      has_team: formStr(formData, "team") || null,
    });

  if (error) {
    console.error("submitChapterApplication", error);
    return { status: "error", message: GENERIC_ERROR };
  }

  await sendAdminNotification("New chapter application", [
    ["Name", fullName],
    ["School", school],
    ["Email", email],
    ["Year", formStr(formData, "year")],
    ["Instagram", formStr(formData, "instagram")],
    ["Phone", formStr(formData, "phone")],
    ["Greek life / club involvement", formStr(formData, "involvement")],
    ["Event experience", formStr(formData, "experience")],
    ["Why SideQuest", formStr(formData, "why")],
    ["Has a team already", formStr(formData, "team")],
  ]);

  return { status: "success", message: "Application received — we'll reach out soon." };
}

export async function submitTeamApplication(
  _prevState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  const name = formStr(formData, "name");
  const school = formStr(formData, "school");
  const role = formStr(formData, "role");
  const email = formStr(formData, "email");

  if (!name || !school || !role || !email) {
    return { status: "error", message: "Name, school, role, and email are required." };
  }

  const { error } = await getSupabaseAdmin()
    .from("team_applications")
    .insert({
      name,
      school,
      role,
      email,
      year: formStr(formData, "year") || null,
      instagram: formStr(formData, "instagram") || null,
      phone: formStr(formData, "phone") || null,
      experience: formStr(formData, "experience") || null,
      availability: formStr(formData, "availability") || null,
      why: formStr(formData, "why") || null,
      portfolio_url: formStr(formData, "portfolio") || null,
    });

  if (error) {
    console.error("submitTeamApplication", error);
    return { status: "error", message: GENERIC_ERROR };
  }

  await sendAdminNotification("New team application", [
    ["Name", name],
    ["School", school],
    ["Role", role],
    ["Email", email],
    ["Year", formStr(formData, "year")],
    ["Instagram", formStr(formData, "instagram")],
    ["Phone", formStr(formData, "phone")],
    ["Experience", formStr(formData, "experience")],
    ["Availability", formStr(formData, "availability")],
    ["Why SideQuest", formStr(formData, "why")],
    ["Portfolio / social links", formStr(formData, "portfolio")],
  ]);

  return { status: "success", message: "Application received — we'll reach out soon." };
}

export async function submitContactMessage(
  _prevState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  const name = formStr(formData, "name");
  const email = formStr(formData, "email");
  const reason = formStr(formData, "reason");
  const message = formStr(formData, "message");

  if (!name || !email || !reason || !message) {
    return { status: "error", message: "Name, email, reason, and message are required." };
  }

  const { error } = await getSupabaseAdmin()
    .from("contact_messages")
    .insert({
      name,
      email,
      reason,
      message,
      phone: formStr(formData, "phone") || null,
      instagram: formStr(formData, "instagram") || null,
    });

  if (error) {
    console.error("submitContactMessage", error);
    return { status: "error", message: GENERIC_ERROR };
  }

  await sendAdminNotification(`New contact message: ${reason}`, [
    ["Name", name],
    ["Email", email],
    ["Reason", reason],
    ["Phone", formStr(formData, "phone")],
    ["Instagram", formStr(formData, "instagram")],
    ["Message", message],
  ]);

  return { status: "success", message: "Message sent — we'll get back to you soon." };
}
