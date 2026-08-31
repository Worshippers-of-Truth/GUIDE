"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  getGuideFingerprint,
  getGuidePasswordHash,
  getGuidePasswordPlain,
  getGuideSecret,
  isGuideHoldEnabled,
} from "./config";
import { writeGuideCookie } from "./cookies";
import { verifyGuidePassword, verifyPlainGuidePassword } from "./hash";
import { allowUnlockAttempt } from "./rate-limit";

const GENERIC_UNLOCK_ERROR = "That word does not open this guide.";

export type UnlockGuideResult = { error?: string };

async function unlockAttemptAllowed(): Promise<boolean> {
  try {
    const h = await headers();
    const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    return allowUnlockAttempt(`guide:${ip}`);
  } catch (error) {
    console.error(
      "[wot-guide] rate limit failed — allowing the attempt",
      error,
    );
    return true;
  }
}

export async function unlockGuide(
  formData: FormData,
): Promise<UnlockGuideResult> {
  const password =
    typeof formData.get("password") === "string"
      ? String(formData.get("password"))
      : "";

  if (!isGuideHoldEnabled()) {
    redirect("/");
  }

  const allowed = await unlockAttemptAllowed();
  if (!allowed) {
    return { error: "Too many attempts. Please wait a moment." };
  }

  const fingerprint = getGuideFingerprint();
  if (!fingerprint || !password) {
    return { error: GENERIC_UNLOCK_ERROR };
  }

  let ok = false;
  try {
    const hash = getGuidePasswordHash();
    const plain = getGuidePasswordPlain();
    if (hash) {
      ok = await verifyGuidePassword(password, hash);
    } else if (plain) {
      ok = await verifyPlainGuidePassword(password, plain, getGuideSecret());
    }
  } catch (error) {
    console.error("[wot-guide] verify failed", error);
    return { error: GENERIC_UNLOCK_ERROR };
  }

  if (!ok) {
    return { error: GENERIC_UNLOCK_ERROR };
  }

  await writeGuideCookie(fingerprint, getGuideSecret());
  revalidatePath("/", "layout");
  redirect("/");
}

export async function previewGuidePasswordHash(
  formData: FormData,
): Promise<{ hash?: string; error?: string }> {
  const password =
    typeof formData.get("password") === "string"
      ? String(formData.get("password")).trim()
      : "";
  if (password.length < 4) {
    return { error: "Choose a longer word." };
  }

  const { hashGuidePassword } = await import("./hash");
  const hash = await hashGuidePassword(password);
  return { hash };
}
