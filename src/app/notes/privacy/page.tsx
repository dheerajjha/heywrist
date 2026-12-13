import { Metadata } from "next";
import PolicyLayout from "../../components/PolicyLayout";

export const metadata: Metadata = {
  title: "Dexter Notes - Privacy Policy",
  description: "Privacy policy for the Dexter Notes app by HeyWrist",
};

export default function NotesPrivacy() {
  return (
    <PolicyLayout appName="Dexter Notes" slug="notes" title="Privacy Policy">
      <p><strong>Effective Date:</strong> April 1, 2026</p>
      <p><strong>Last Updated:</strong> December 13, 2026</p>

      <p>
        Hey Wrist (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) built Dexter Notes as an AI-powered
        notes, tasks, and personal CRM application for iPhone and Apple Watch.
        This Privacy Policy describes what information Notes accesses, how it
        is processed, and what rights you have regarding your data.
      </p>
      <p>
        <strong>In short:</strong> Your notes, tasks, and transcripts sync
        through our own server, starting with an anonymous account the first
        time you open the app. Your voice recordings are never uploaded to our
        server. Cloud AI features are off until you turn them on, and we keep
        what you send to them. Mixpanel receives usage events and crash reports
        tied to a device ID, but not the text of your notes or tasks.
      </p>

      <h2>1. Information We Access</h2>

      <h3>1.1 Microphone &amp; Speech Recognition</h3>
      <p>
        Dexter Notes may request microphone access for voice note recording on iPhone
        and Apple Watch. Voice recordings are stored locally on your device, and
        a recording made on Apple Watch is copied to your iPhone. Audio is never
        sent to our server or our AI service. Transcription uses Apple&apos;s
        speech recognition framework, which may send the audio to Apple to
        process it. The transcript syncs to our server with its note.
      </p>

      <h3>1.2 Sync and Your Account</h3>
      <p>
        Dexter Notes syncs your notes, tasks, folders, tags, people, and
        transcripts through our own server so they can reach your other
        devices. Until you sign in, they belong to an anonymous account
        identified by a random ID kept on your device. To use the same library
        on another device, add an email address and password in Settings
        &rarr; Sync &amp; Account. Section 9 lists what the server holds.
      </p>

      <h3>1.3 People</h3>
      <p>
        The People feature keeps the names and email addresses you enter and
        links them to your notes and tasks. They sync to our server with the
        rest of your library. Dexter Notes does not read your device contacts.
      </p>

      <h3>1.4 Notifications</h3>
      <p>
        Dexter Notes may request permission to send local notifications for task
        reminders and due dates. Notifications are scheduled on-device and
        do not involve external servers.
      </p>

      <h3>1.5 Information We Do NOT Collect</h3>
      <p>Dexter Notes does not collect or request:</p>
      <ul>
        <li>Your name (an account needs only an email address and a password)</li>
        <li>Device location (GPS or Location Services)</li>
        <li>Your device contacts or calendar</li>
        <li>Photos or camera access</li>
        <li>Health or fitness data</li>
        <li>Your advertising identifier (IDFA)</li>
        <li>Browsing history or usage data outside the app</li>
      </ul>

      <h2>2. AI Processing</h2>
      <p>
        Dexter Notes uses a secure enterprise cloud AI service (Microsoft Azure
        OpenAI Service), accessed through our own proxy, for AI features
        including:
      </p>
      <ul>
        <li><strong>Ask AI chat</strong> — your question, plus the titles and first 300 characters of your 15 most recently edited notes and your 15 newest tasks</li>
        <li><strong>AI Creations</strong> — the note you choose, and any instructions you add, turned into a summary, to-do list, email, meeting notes, and more</li>
        <li><strong>Voice note titles</strong> — the first 500 characters of the transcript</li>
        <li><strong>Transcript clean-up</strong> (Notes Pro) — the full transcript</li>
        <li><strong>Inbox organizing</strong> (Notes Pro) — the title and text of each Inbox note, to choose a category and tags</li>
      </ul>
      <p>
        Cloud AI features are <strong>opt-in</strong>. The first time you invoke
        an AI feature, the app shows an in-app disclosure and asks for your
        explicit permission before any content leaves your device. You can
        revoke this permission at any time in Settings → Intelligence.
      </p>
      <p>
        Text sent to the AI service is processed and returned over HTTPS. It is
        not used for model training.
      </p>
      <p>We keep what you send to AI features, and the replies, to fix problems and improve the app. We never sell it.</p>
      <p>
        When the AI service is unavailable or you have declined cloud AI,
        a heuristic on-device fallback engine handles supported requests locally.
      </p>

      <h2>3. Data Stored on Your Device</h2>
      <p>
        Dexter Notes stores the following data locally. Everything except voice
        recordings and app preferences also syncs to our server (Section 1.2):
      </p>
      <ul>
        <li><strong>Notes</strong> — text, voice recordings, transcriptions</li>
        <li><strong>Tasks</strong> — title, due date, priority, completion status</li>
        <li><strong>Folders &amp; tags</strong> — organizational structure</li>
        <li><strong>People/CRM data</strong> — names and email addresses you add, linked notes, interaction history</li>
        <li><strong>App preferences</strong> — theme, notification settings, AI preferences</li>
      </ul>

      <h2>4. Data Sharing</h2>
      <p>
        We do not sell, rent, or trade your data. We do not disclose your notes
        or tasks to any third party beyond what is necessary to host our server
        and for AI processing as described above. Mixpanel receives usage events
        and crash reports, but not the text of your notes or tasks &mdash; see
        Section 5.
      </p>

      <h2>5. Third-Party Services</h2>
      <p>Dexter Notes integrates with the following services:</p>
      <ul>
        <li><strong>Microsoft Azure OpenAI Service</strong> — for AI-powered features (text processing, no model training on your content), reached through our own proxy, which runs on Cloudflare and keeps the record described in Section 2</li>
        <li><strong>Google Cloud</strong> — hosts our own server, which stores and syncs your library (Section 1.2)</li>
        <li><strong>Mixpanel</strong> — for product-usage events (which screens you open, which features you use, your plan, and purchases and trials with the product and price) and crash reports. Events are tied to a pseudonymous ID for your device, which is not your name, email, or account, and carry device details such as model, iOS version, language, and display settings. They include counts and lengths (such as how many characters a search had) and labels derived from your notes (such as a note&apos;s category), but never the text of your notes, tasks, searches, transcripts, or AI requests and replies. Crash reports include the crash type, the app build and iOS version, and up to ten code addresses from the crashed thread&apos;s stack trace; we also send how long the app froze when it hangs and a daily count of the ways the app closed. Mixpanel also estimates your approximate location (city, region, and country) from your IP address.</li>
        <li><strong>Our update service</strong> — when you open the app, it receives the app version and build, your iOS version and language, and a random number from 0 to 99, and tells the app whether an update is needed</li>
        <li><strong>Apple</strong> — handles purchases and speech recognition, and keeps a small marker in your iCloud Keychain so the app can tell a reinstall from a new install</li>
      </ul>
      <p>Dexter Notes does not include any:</p>
      <ul>
        <li>Advertising or ad-tracking frameworks</li>
        <li>Social media SDKs</li>
      </ul>

      <h2>6. Apple Watch Integration</h2>
      <p>
        Dexter Notes&apos; Apple Watch app allows you to create quick notes, view tasks,
        and record voice memos from your wrist. The Watch app never contacts
        our server itself: it sends what you capture to your iPhone over
        WatchConnectivity, and your iPhone then syncs it like any other note.
      </p>

      <h2>7. Data Retention &amp; Deletion</h2>
      <p>You can manage your data:</p>
      <ul>
        <li>Delete individual notes, tasks, or voice recordings from within the app</li>
        <li>Delete your account, and everything our server holds for it, in Settings → Sync &amp; Account → Delete Account</li>
        <li>Turn off cloud AI in Settings → Intelligence</li>
        <li>Revoke microphone, speech recognition, or notification permissions from iOS Settings</li>
      </ul>
      <p>
        When you delete a single note, task, or recording, it disappears from
        your devices, but our server keeps a deleted copy until you delete your
        account. Uninstalling Dexter Notes removes your library from the device
        but not from our server, so delete your account first if you want that
        copy gone. AI request records and Mixpanel events are not tied to your
        account, so deleting your account does not remove them.
      </p>

      <h2>8. Children&apos;s Privacy</h2>
      <p>
        Dexter Notes is not directed at children under the age of 13. We do not
        knowingly collect personal information from children.
      </p>

      <h2>9. International Users</h2>
      <p>
        Your notes and tasks are stored on your device{" "}
        <strong>
          and, from the first time you open the app, on our own server (hosted
          on Google Cloud in the United States)
        </strong>{" "}
        so they can reach your other devices. What that server holds: note
        titles and bodies, categories, AI summaries, task titles and dates,
        folder and tag names, the names and email addresses you add in People,
        the text of any recording transcriptions, the email address of your
        account and a hashed form of its password if you create one, and the
        random ID of an anonymous account. It is sent over HTTPS. You can
        delete it at any time from Settings &rarr; Sync &amp; Account, and
        deleting your account removes it. <strong>Your voice recordings are
        never sent to our server.</strong>
      </p>
      <p>
        When you have opted into cloud AI features, AI processing requests are
        sent over HTTPS to our cloud AI provider&apos;s servers (US-based). AI
        requests carry no account ID or device ID. Mixpanel also processes data
        in the United States.
      </p>

      <h2>10. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with an updated effective date. Continued use of
        Dexter Notes after changes constitutes acceptance.
      </p>

      <h2>11. Contact Us</h2>
      <p>Questions about this Privacy Policy? Contact us at:</p>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:founder@heywrist.com">founder@heywrist.com</a>
      </p>
      <p><strong>Developer:</strong> Hey Wrist</p>
    </PolicyLayout>
  );
}
