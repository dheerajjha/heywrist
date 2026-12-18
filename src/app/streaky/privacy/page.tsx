import { Metadata } from "next";
import PolicyLayout from "../../components/PolicyLayout";

export const metadata: Metadata = {
  title: "Streaky - Privacy Policy",
  description: "Privacy policy for the Streaky app by HeyWrist",
};

export default function StreakyPrivacy() {
  return (
    <PolicyLayout appName="Streaky" title="Privacy Policy">
      <p><strong>Effective Date:</strong> May 13, 2026</p>
      <p><strong>Last Updated:</strong> December 18, 2026</p>

      <p>
        Hey Wrist (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) built Streaky as a premium habit
        tracking application for iPhone, iPad, and Apple Watch. This Privacy
        Policy describes what information Streaky accesses, how it is processed,
        and what rights you have regarding your data.
      </p>
      <p>
        <strong>In short:</strong>{" "}Streaky does not require an account and
        never sees your name or email. Your habit data, completion history,
        streaks, and preferences are stored on your device and synced through
        your private iCloud account, which we cannot read. We use Mixpanel for
        usage analytics, tied to an identifier for your device, so we know which
        features matter and where to invest engineering effort. From version
        1.7.6, Streaky asks once whether you want to share the names, goals
        and schedules of your habits with us. It is off unless you say yes;
        until then, events about a habit carry the length of its name, not the
        name you typed. Versions before 1.7.3 include the name itself &mdash;
        see Section 4.
        Apart from that choice, Streaky has no setting to turn analytics off.
        Apple processes any in-app purchases &mdash; we never receive your
        payment information.
      </p>

      <h2>1. Information We Access</h2>

      <h3>1.1 Apple HealthKit Data</h3>
      <p>
        Streaky accesses data from Apple Health (HealthKit) only after you
        explicitly grant permission through the iOS system-level permissions
        dialog. We may request <strong>read-only</strong> access to the
        following categories to enable automatic habit completion:
      </p>
      <ul>
        <li><strong>Activity</strong> — steps, active calories, exercise minutes, stand minutes</li>
        <li><strong>Fitness</strong> — walking/running distance, cycling distance, swimming distance, flights climbed</li>
        <li><strong>Workouts</strong> — whether you logged a workout (any workout, or a run, ride, yoga, strength, Pilates or hiking workout)</li>
        <li><strong>Mindfulness</strong> — mindful minutes</li>
        <li><strong>Sleep</strong> — sleep duration (for sleep-related habits)</li>
        <li><strong>Nutrition</strong> — water intake (for hydration habits) and caffeine intake</li>
        <li><strong>Body measurements</strong> — whether you logged your weight (for weigh-in habits)</li>
      </ul>
      <p>
        Streaky reads HealthKit data solely to check whether health-related
        habits are complete. You can revoke any or all HealthKit permissions at
        any time from Settings → Privacy &amp; Security → Health on your
        device. Streaky does not write data to HealthKit.
      </p>
      <p>
        In accordance with Apple&apos;s HealthKit guidelines, health data accessed
        through HealthKit is <strong>never</strong> used for advertising,
        marketing, or data mining, and is <strong>never</strong> transmitted to
        any third party.
      </p>

      <h3>1.2 iCloud Sync (CloudKit)</h3>
      <p>
        Streaky uses Apple&apos;s CloudKit to sync your habit data across your
        Apple devices. This data is stored in your <strong>private iCloud
        container</strong> and is accessible only to you through your Apple ID.
        We do not have access to your iCloud data.
      </p>
      <p>
        You can disable iCloud sync at any time from Settings → [your name] →
        iCloud → Streaky. Disabling sync will keep data local to each device.
        iCloud sync is subject to{" "}
        <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">
          Apple&apos;s Privacy Policy
        </a>.
      </p>

      <h3>1.3 Notifications</h3>
      <p>
        Streaky may request permission to send local notifications to remind you
        about your habits. These notifications are scheduled entirely on your
        device and do not involve any external push notification servers. No
        notification content is transmitted externally.
      </p>

      <h3>1.4 Siri Shortcuts</h3>
      <p>
        Streaky supports Siri Shortcuts for hands-free habit completion. Siri
        interaction data is processed by Apple on your device. We never receive
        what you say to Siri; when a Streaky shortcut runs, Mixpanel receives
        which Streaky action ran and whether it completed a habit (Section 4).
      </p>

      <h3>1.5 Information We Do NOT Collect</h3>
      <p>Streaky does not collect, access, or request:</p>
      <ul>
        <li>Your name or email address</li>
        <li>Device location (GPS or Location Services)</li>
        <li>Contacts, photos, calendar, or microphone access</li>
        <li>Apple&apos;s Advertising Identifier (IDFA), and we do not use the App Tracking Transparency framework &mdash; we do not track you across other apps or websites</li>
        <li>Browsing history or usage data outside the app</li>
        <li>Your completion notes, or the note or link you add to a habit. A habit&apos;s name is collected only if you choose to share it (version 1.7.6 and later) or if your version is older than 1.7.3 &mdash; see Section 4</li>
      </ul>

      <h2>2. Data Stored on Your Device</h2>
      <p>Streaky stores the following data locally:</p>
      <ul>
        <li><strong>Habit definitions</strong> — name, icon, color, schedule, frequency</li>
        <li><strong>Completion history</strong> — dates and times habits were completed</li>
        <li><strong>Streak data</strong> — current and best streaks, milestone tiers</li>
        <li><strong>Gamification data</strong> — XP, levels, narrative progress</li>
        <li><strong>App preferences</strong> — theme, notification settings, display options</li>
      </ul>

      <h2>3. Data Sharing</h2>
      <p>
        We do not sell, rent, or trade your data. The only third party that
        receives data from Streaky is Mixpanel, which receives the usage events
        described in Section 4, including events about the habits you create
        and complete and, if you choose to share them, the names, goals and
        schedules of your habits.
      </p>
      <p>
        <strong>Update notices.</strong>{" "}When you open Streaky on iPhone or
        iPad, and each time you return to it, it asks our server
        (config.heywrist.com) whether there is a notice for its version, such
        as an available update. That request carries the app version and build,
        the iOS version, your preferred language and a random number used to
        roll notices out gradually, and nothing about your habits. Like any web
        request, it also shows the server your IP address.
      </p>

      <h2>4. Analytics &mdash; Mixpanel</h2>
      <p>
        Streaky uses{" "}
        <a href="https://mixpanel.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">
          Mixpanel
        </a>{" "}
        to understand how the app is used and where to invest engineering
        effort. We send:
      </p>
      <ul>
        <li>A device identifier derived from Apple&apos;s <code>identifierForVendor</code>, which links your events together. Deleting Streaky does not always reset it. It is not your name, email or advertising identifier</li>
        <li>App version, build number, iOS version, device model and screen size, your device&apos;s language and the app&apos;s language, a random ID for each app session, whether it is an App Store or test install, and when Streaky first and last ran on your device</li>
        <li>Display and usage context &mdash; light or dark mode, text size range, whether notifications are allowed, and roughly how long you have used Streaky (in ranges such as 1&ndash;6 days)</li>
        <li>Event names &mdash; e.g. &quot;habit created&quot;, &quot;habit completed&quot;, &quot;settings viewed&quot;, &quot;paywall shown&quot;, &quot;purchase completed&quot;</li>
        <li>Event properties &mdash; habit settings such as type and category (e.g. &quot;positive&quot;, &quot;timed&quot;), schedule, icon and color (an emoji you type is replaced with a placeholder), reminder time, timer length, and whether a habit has a note or a link (never their contents); streak lengths, completion rates, and counts of habits and completions; how long a timer ran; how soon after first opening Streaky you first checked off a habit; which screen, button, template or starter habit an action came from; theme choice and language</li>
        <li><strong>The length of a habit&apos;s name</strong> &mdash; the number of characters. The name itself is sent only if you choose to share it, or by versions before 1.7.3; see below</li>
        <li><strong>Habit details, only if you choose to share them</strong> (version 1.7.6 and later) &mdash; a habit&apos;s name, type, goal and schedule, sent when you add, edit, check off or delete it. Never for a habit linked to Apple Health; see below</li>
        <li>Shortcuts, notifications, Apple Watch and widgets &mdash; which Streaky shortcut ran, a notification being opened, marked done or snoozed, and habits completed or undone on Apple Watch or in a widget (sent by the iPhone app)</li>
        <li>Purchases &mdash; the paywall being shown, plans tapped, purchases and restores started, completed, pending, cancelled or failed (with the product, whether it was a free trial, and the reason for a failure), billing problems Apple reports, and whether you have Streaky Premium and on which plan</li>
        <li>Diagnostics &mdash; crash, hang and exit reports from Apple&apos;s MetricKit, such as the crash type and code, up to ten stack frames from the thread that crashed (as positions in the code, not data), how long a hang lasted, counts of how the app exited, the app build, iOS version and device type. They contain nothing from your habits</li>
        <li><strong>An approximate location from your IP address.</strong> Like most online services, Mixpanel receives the IP address the data comes from and may use it to estimate your country, region and city</li>
      </ul>
      <p>
        <strong>Sharing habit details.</strong>{" "}A habit name can be personal,
        so Streaky now sends it only with your permission. In version 1.7.6 and
        later, once you have checked off a habit on two different days, a card
        on the main screen asks whether you want to share the names, goals and
        schedules of your habits, so that we can suggest better habits and
        templates. Unless you tap Share, or turn it on later in Settings, an
        event about a habit carries only the number of characters in its name
        and, if you added one of our ready-made habits, which one it was. If
        you do share, events about adding, editing, checking off or deleting a
        habit also carry its name, type, goal and schedule. They are tied to
        the same device identifier as your other events, never to your name. A
        habit that is linked to Apple Health, or that Apple Health has ever
        completed for you, is never included.
      </p>
      <p>
        You can change your mind at any time under Settings → Help improve
        Streaky → Share Habit Details. Turning it off stops the sharing at once
        and discards details that have not been sent yet. It does not remove
        what was already sent; Section 6 says how to ask us to delete that.
      </p>
      <p>
        <strong>Older versions.</strong>{" "}Versions 1.7.3 to 1.7.5 send only the
        number of characters in a habit&apos;s name. Versions before 1.7.3 sent
        the name you typed, and an install that has not updated yet still does
        &mdash; so if you are on an earlier version, please treat a habit name
        as something you have shared with us until you update. You can also
        rename a habit to something neutral.
      </p>
      <p>
        We <strong>never</strong> send your completion notes, a habit&apos;s
        pinned note or link, your HealthKit readings, or your name or email
        address to Mixpanel. When Apple Health marks a habit done for you, the
        events Mixpanel receives say only that it happened automatically, not
        which habit it was or what Health recorded.
      </p>
      <p>
        Mixpanel is not used for advertising or for cross-app tracking, and
        Streaky does not use Apple&apos;s App Tracking Transparency framework.
      </p>
      <p>
        Apart from Share Habit Details, Streaky has no setting to turn
        analytics off. It does{" "}
        <strong>not</strong> include any advertising SDKs, social media SDKs, or
        a separate crash-reporting service: the crash reports described above go
        to Mixpanel with the other events.
      </p>
      <p>
        Apple may also collect aggregated, anonymized telemetry as part of
        standard App Store services. See{" "}
        <a href="https://www.apple.com/privacy/" target="_blank" rel="noopener noreferrer">
          Apple&apos;s Privacy Policy
        </a>{" "}
        for details.
      </p>

      <h2>5. Apple Watch &amp; Widgets</h2>
      <p>
        Streaky&apos;s Apple Watch app allows you to view and complete habits from
        your wrist. Home Screen and Lock Screen widgets display your habit
        progress. Widget and watch data moves only through your private iCloud
        account, Apple&apos;s connection between your iPhone and Apple Watch, or
        shared storage on the device; it does not pass through our servers.
        When you complete a habit on the Watch or in a widget, the iPhone app
        sends Mixpanel an event recording it (Section 4).
      </p>

      <h2>6. Data Retention &amp; Deletion</h2>
      <p>You are in full control of your data:</p>
      <ul>
        <li>Delete individual habits or completion history from within the app</li>
        <li>Stop sharing habit details at any time under Settings → Help improve Streaky</li>
        <li>Revoke HealthKit permissions at any time from iOS Settings</li>
        <li>Disable iCloud sync to keep data local only</li>
        <li>Delete all app data by uninstalling the app</li>
      </ul>
      <p>
        When you uninstall Streaky, all locally stored data is permanently
        removed, except one small keychain item that records when Streaky was
        first opened after installing, so that a reinstall can be told apart
        from a new install (iCloud Keychain syncs it if you use it). iCloud data
        can be removed from Settings → [your name] → iCloud → Manage Storage.
        Uninstalling does not remove analytics events Streaky has already sent
        to Mixpanel.
      </p>
      <p>
        To ask us to delete analytics data, including habit details you shared,
        email{" "}
        <a href="mailto:founder@heywrist.com">founder@heywrist.com</a>. Because
        the data is tied to a device identifier rather than to your name or
        email, we will need your help to find which data is yours.
      </p>

      <h2>7. Children&apos;s Privacy</h2>
      <p>
        Streaky is not directed at children under the age of 13. We do not
        knowingly collect personal information from children.
      </p>

      <h2>8. International Users</h2>
      <p>
        Your habit data is stored on your device and in your personal iCloud
        account &mdash; we do not operate any servers that hold it. The
        analytics events described in Section 4, including any habit details
        you choose to share, are processed by Mixpanel, which may store them
        on infrastructure outside your country.
        See{" "}
        <a href="https://mixpanel.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">
          Mixpanel&apos;s Privacy Policy
        </a>{" "}
        for details on their data handling and regional storage.
      </p>

      <h2>9. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with an updated effective date. Continued use of
        Streaky after changes constitutes acceptance.
      </p>

      <h2>10. Contact Us</h2>
      <p>Questions about this Privacy Policy? Contact us at:</p>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:founder@heywrist.com">founder@heywrist.com</a>
      </p>
      <p><strong>Developer:</strong> Hey Wrist</p>
    </PolicyLayout>
  );
}
