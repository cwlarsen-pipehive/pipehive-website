import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";

// Public, no login. This is the URL submitted to Google Play as the "Delete account URL"
// under Data safety, which Play requires to be reachable by someone who cannot sign in --
// including a person who has already lost access to the app.
//
// Deliberately makes no promise about how long deletion takes, and does not use the word
// "immediately". Nothing in the deletion function implements a retention window, and claiming
// one we do not enforce is worse than claiming nothing.

export const metadata: Metadata = {
  title: "Delete your account | PipeHive",
  description:
    "How to delete your PipeHive account and what happens to your data, including the project records that remain with your employer.",
};

export default function DeleteAccount() {
  return (
    <LegalPage title="Delete your account" updated="Account deletion for the PipeHive application">
      <p>
        This page explains how to delete your account in <strong>PipeHive</strong>, the field
        operations application published by <strong>PIPEHIVE TECH INC.</strong>, and exactly what
        is deleted and what is kept.
      </p>

      <h3>Delete your account in the app</h3>
      <p>You can start and complete account deletion yourself, inside PipeHive:</p>
      <ol>
        <li>Open <strong>Profile &amp; Settings</strong>.</li>
        <li>Open the <strong>Account</strong> section (&ldquo;Sign out and account actions&rdquo;).</li>
        <li>Tap <strong>Delete My Account</strong>.</li>
        <li>Read the confirmation, enter your password, and type <strong>DELETE</strong> to confirm.</li>
      </ol>
      <p>
        You are asked for your password because deletion cannot be undone. Once it completes you
        are signed out and your sign-in no longer works.
      </p>

      <h3>If you cannot open the app</h3>
      <p>
        If you have lost access to your device or can no longer sign in, email{" "}
        <a href="mailto:c.w.larsen@pipehive.net">c.w.larsen@pipehive.net</a> from the address on
        your account and ask for your account to be deleted. We may need to confirm your identity
        before acting, so that nobody else can close your account.
      </p>

      <h3>What is deleted</h3>
      <ul>
        <li>Your sign-in credentials and your ability to access PipeHive.</li>
        <li>Your personal profile information: email address, phone number and personal notes.</li>
        <li>Your notification settings, digest preferences and other saved preferences.</li>
        <li>Push notification registrations and device identifiers for your devices.</li>
        <li>The link between your project memberships and your sign-in identity.</li>
      </ul>

      <h3>What is kept, and why</h3>
      <p>
        PipeHive is used to record safety and construction work. Records you created or completed
        are the records of the company or project operator you did that work for, and they are
        retained to meet that company&rsquo;s legal, regulatory and contractual obligations. They
        are not deleted when you delete your account, and they continue to show your name.
      </p>
      <ul>
        <li>
          Field Level Hazard Assessments, tailgate meetings, inspections, deficiencies, daily
          reports, signatures, messages and audit records.
        </li>
        <li>
          Yard, fabrication and quality records, including work you completed or signed off.
        </li>
        <li>
          Certifications and expense receipts that support project work. These are moved out of
          your personal profile and kept by the company, with your name attached.
        </li>
        <li>
          Your name and role on the projects you were a member of, so that the records above can
          still be attributed correctly. Your membership is marked as belonging to a deleted
          account and can no longer be used to sign in.
        </li>
      </ul>
      <p>
        If you believe a specific record should be removed, that request goes to the company that
        operates the project, because the record belongs to them. We will direct your request to
        them or act on their instruction — see our <a href="/privacy">Privacy Policy</a>.
      </p>

      <h3>Backups</h3>
      <p>
        Deleted data may persist for a limited period in routine system backups before those
        backups age out. It is not restored to the application and is not accessible in PipeHive
        once your account is deleted.
      </p>

      <h3>Questions</h3>
      <p>
        <a href="mailto:c.w.larsen@pipehive.net">c.w.larsen@pipehive.net</a>
        <br />
        PIPEHIVE TECH INC., British Columbia, Canada
      </p>
    </LegalPage>
  );
}
