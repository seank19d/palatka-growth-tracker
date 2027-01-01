import { describeResendFailure, resendApiKey, sendResendEmail } from "@/lib/digest/resend.server";

/** Email the site owner. Never throws: a failed alert must not break the form or job behind it. */
export async function notifyInbox(subject: string, text: string): Promise<void> {
  const to = process.env.ALERT_EMAIL?.trim();
  if (!resendApiKey() || !to) {
    console.warn("[notify] skipped — set RESEND_API_KEY and ALERT_EMAIL");
    return;
  }
  const mail = await sendResendEmail({ to, subject, text });
  if (mail.ok) console.info("[notify] email accepted", mail.id);
  else console.error("[notify] email failed", describeResendFailure(mail));
}
