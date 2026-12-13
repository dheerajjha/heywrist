import { Metadata } from "next";
import PolicyLayout from "../../components/PolicyLayout";

export const metadata: Metadata = {
  title: "Tickd - Privacy Policy",
  description: "Privacy policy for the Tickd app by HeyWrist",
};

export default function TickdPrivacy() {
  return (
    <PolicyLayout appName="Tickd" slug="tickd" title="Privacy Policy">
      <p><strong>Effective Date:</strong> June 8, 2026</p>
      <p><strong>Last Updated:</strong> December 13, 2026</p>

      <p>
        Hey Wrist (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) built Tickd as a calm daily
        planner and to-do application for iPhone and Apple Watch. This Privacy
        Policy describes what information Tickd accesses, how it is processed,
        and what rights you have regarding your data.
      </p>
      <p>
        <strong>In short:</strong>{" "}Tickd needs no sign-up. The first time you
        open it, it creates an account for you without asking for your name or
        email, and your tasks are stored on your device and on our server so
        they sync across your devices. You can add an email address and
        password to that account if you choose. When you use the AI planner,
        what you type or dictate, along with today&apos;s tasks and your Later
        list, is sent through our servers to a secure enterprise cloud AI
        service to build your schedule; it is not used to train AI models. We
        use Mixpanel for usage analytics and crash reports, which are tied to
        an identifier for your device. Apple processes any in-app purchases
        &mdash; we never receive your payment information.
      </p>

      <h2>1. Information We Access</h2>

      <h3>1.1 Microphone &amp; Speech Recognition</h3>
      <p>
        Tickd requests microphone and speech recognition access only when you
        tap the mic button in the AI planner to speak a request instead of
        typing it. Your speech is converted to text so the planner can act on
        it. Transcription is performed by Apple&apos;s speech recognition
        framework, which may process your audio on your device or on
        Apple&apos;s servers &mdash; raw audio is not stored by Tickd or sent
        to our servers. You can decline these permissions and still use Tickd by
        typing instead, and you can revoke them at any time in iOS Settings.
      </p>

      <h3>1.2 Your Account &amp; Sync</h3>
      <p>
        Tickd needs no sign-up. The first time it opens, it creates an account
        for you on <strong>our own server</strong> without asking for your name
        or email. The account&apos;s sign-in key is kept in your keychain and,
        if iCloud Keychain is on, shared with your other Apple devices so they
        use the same account. For each device, our server stores a random
        device identifier, the type of device (for example, iPhone), the app
        version, and when it last connected.
      </p>
      <p>
        Your tasks are stored on our server so they sync across your devices.
        For each task it holds the title, notes, date, time, duration, colour,
        icon, completion status, repeat setting and your time zone, plus any
        subtasks. Data is sent over an encrypted HTTPS connection.
      </p>
      <p>
        You can choose to add an email address and password to your account in
        Settings (&quot;Create an account&quot;). If you do, our server stores
        your email address and a secure hash of your password, never the
        password itself. You can delete your account and everything on our
        server at any time (see Section 8). iCloud Keychain is subject to{" "}
        <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">
          Apple&apos;s Privacy Policy
        </a>.
      </p>

      <h3>1.3 Notifications</h3>
      <p>
        Tickd may request permission to send local notifications to remind you
        about scheduled tasks and routines. These notifications are scheduled
        entirely on your device and do not involve any external push
        notification servers.
      </p>

      <h3>1.4 Calendar</h3>
      <p>
        If you turn on the calendar overlay (a Tickd Pro feature), Tickd asks
        for access to your calendars and shows that day&apos;s events on your
        timeline. Your events are read on your device only &mdash; they are not
        sent to our servers, the AI planner, or Mixpanel. You can turn the
        overlay off in Tickd&apos;s Settings or revoke calendar access in iOS
        Settings.
      </p>

      <h3>1.5 Information We Do NOT Collect</h3>
      <p>Tickd does not collect, access, or request:</p>
      <ul>
        <li>Your name, or your email address unless you add one to your account (Section 1.2)</li>
        <li>Device location (GPS or Location Services)</li>
        <li>Contacts, photos, or health data</li>
        <li>Apple&apos;s Advertising Identifier (IDFA) &mdash; we do not use the App Tracking Transparency framework and do not track you across other apps or websites</li>
        <li>Browsing history or usage data outside the app</li>
      </ul>

      <h2>2. AI Planner &mdash; Enterprise Cloud AI Provider</h2>
      <p>
        Tickd&apos;s headline feature lets you describe your day in natural
        language (for example, &quot;plan my afternoon around 2 hours of deep
        work&quot;) and turns it into a schedule. To do this, the text you type
        or dictate into the AI planner, along with today&apos;s tasks and your
        Later list, is sent over an encrypted HTTPS connection, through our own
        servers, to a <strong>secure enterprise cloud AI service</strong>,
        hosted in US-based cloud regions and bound by an enterprise
        data-processing agreement. The generated schedule is returned to your
        device.
      </p>
      <p>What is and isn&apos;t sent:</p>
      <ul>
        <li><strong>Sent:</strong> the text of the planning request you choose to make (and prior messages in that conversation needed for context), today&apos;s date and time, the title, time, duration, colour and completion status of each task scheduled for today, and the title and duration of each item in your Later list. The request passes through our own server and is authenticated with your account so that we can limit how many requests each account makes, but your name and email address are not part of what the AI service receives.</li>
        <li><strong>Not sent to the AI service:</strong> your name or email, your task notes and subtasks, tasks on other days, your calendar, location, contacts, photos, or any account or device identifiers.</li>
      </ul>
      <p>Under our provider&apos;s enterprise terms:</p>
      <ul>
        <li>Your requests are <strong>not used to train</strong> the provider&apos;s or its upstream partners&apos; AI models.</li>
        <li>The provider may retain request data for a limited period (up to 30 days) solely for abuse and misuse monitoring, after which it is deleted.</li>
      </ul>
      <p>
        The AI planner only sends a request when you send it a message. Ask
        Tickd on Apple Watch sends your request through your iPhone in the same
        way. Release builds of Tickd do not log your AI conversations, and our
        servers keep a record of each request (such as its time, size and
        status) but not its text.
      </p>

      <h2>3. Data Stored on Your Device</h2>
      <p>
        Tickd stores the following data on your device. Your tasks, subtasks,
        Later items and daily anchors are also stored on our server so they
        sync (Section 1.2):
      </p>
      <ul>
        <li><strong>Tasks &amp; subtasks</strong> — title, notes, time, completion status</li>
        <li><strong>Schedule &amp; timeline</strong> — time blocks and the order of your day</li>
        <li><strong>Later inbox</strong> — captured ideas not yet scheduled</li>
        <li><strong>Daily anchors</strong> — your wake and wind-down times</li>
        <li><strong>Momentum / streak data</strong></li>
        <li><strong>App preferences</strong> — theme, notification settings, onboarding state</li>
      </ul>

      <h2>4. Data Sharing</h2>
      <p>
        We do not sell, rent, or trade your tasks, schedule, or personal
        information, and we share them only with service providers that
        process them for us: the AI provider in Section 2, Mixpanel, and the
        companies that host our servers. Data leaves your device only for
        (a) syncing your account and tasks with our server
        (Section 1.2), (b) the AI planner requests described in Section 2,
        (c) the analytics events and crash reports described in Section 5, and
        (d) a check for app updates, which sends our update service the
        app&apos;s version and build, your iOS version and language, and a
        random number used to roll out update notices gradually. Apple&apos;s
        own services, such as in-app purchases, iCloud Keychain and speech
        recognition, are provided by Apple under Apple&apos;s Privacy Policy.
      </p>

      <h2>5. Analytics &mdash; Mixpanel</h2>
      <p>
        Tickd uses{" "}
        <a href="https://mixpanel.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">
          Mixpanel
        </a>{" "}
        to understand how the app is used and where to invest engineering
        effort. Tickd sends Mixpanel:
      </p>
      <ul>
        <li>An identifier for your device, which ties together the events your installation sends over time; Mixpanel keeps a profile for it with when it was first and last seen, the app version, and the device model</li>
        <li>App version, build number, iOS version, device model and screen size, and your device&apos;s language settings</li>
        <li>Event names — e.g. &quot;task created&quot;, &quot;day planned&quot;, &quot;paywall shown&quot;, &quot;purchase completed&quot;</li>
        <li>Event properties — e.g. the screen or button an action came from, a task&apos;s duration and colour, how many subtasks it has, the length of an AI planner request (its number of characters, not its text), light or dark appearance, text size, and whether notifications are allowed</li>
        <li>The wake-up and wind-down times, and the time of day you have the most energy, that you choose when you set up Tickd</li>
        <li>Your plan (free or Pro) and purchase events, including the plan chosen, the price shown, and whether a free trial applied</li>
        <li>Crash and performance reports from Apple&apos;s MetricKit: the type of crash and the system&apos;s reason, up to 10 stack frames from the crashed thread (locations in the code that was running, not your data), how long a freeze lasted, counts of how the app was closed, and the app build, iOS version and device type</li>
        <li>Error codes and messages when something fails, such as a sync, an AI planner request, or a purchase</li>
      </ul>
      <p>
        Like most online services, Mixpanel also receives the IP address the
        data comes from and may use it to estimate your country, region and
        city.
      </p>
      <p>
        We <strong>never</strong>{" "}send the text of your tasks, notes,
        subtasks, or AI planner conversations, or your name or email address,
        to Mixpanel. Mixpanel is not used for advertising or cross-app tracking,
        and Tickd does not use Apple&apos;s App Tracking Transparency framework.
      </p>

      <h2>6. In-App Purchases</h2>
      <p>
        Tickd offers an optional premium tier, <strong>Tickd Pro</strong>,
        available as a monthly or annual auto-renewable subscription or a
        one-time lifetime purchase. All purchases are processed by Apple and are
        subject to Apple&apos;s{" "}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer">
          Standard EULA
        </a>. We never receive or store your payment information. Subscriptions
        renew automatically unless cancelled at least 24 hours before the end of
        the current period; you can manage or cancel them in your Apple ID
        settings.
      </p>

      <h2>7. Apple Watch &amp; Widgets</h2>
      <p>
        Tickd&apos;s Apple Watch app lets you view and complete today&apos;s plan
        from your wrist. Your iPhone sends your plan to the watch directly over
        WatchConnectivity, and widgets read it from storage on your device.
        When you use Ask Tickd on the watch, the watch passes your request to
        your iPhone, which sends it to the AI planner as described in Section 2.
      </p>

      <h2>8. Data Retention &amp; Deletion</h2>
      <p>You are in full control of your data:</p>
      <ul>
        <li>Delete individual tasks or scheduled items from within the app; deleted tasks are removed from our server within 60 days</li>
        <li>Revoke microphone, speech, calendar, or notification permissions from iOS Settings</li>
        <li>Delete your account and all of your tasks in Settings → Delete account and data</li>
        <li>Remove the app&apos;s data from a device by uninstalling the app</li>
      </ul>
      <p>
        Deleting your account removes your account, its devices and your tasks
        from our servers immediately, and erases them from the device you
        delete from. We keep only the account&apos;s random identifier, for up
        to a year, so that a device still holding it cannot recreate the
        account. Uninstalling Tickd removes its data from that device, but your
        account and tasks stay on our server and return if you reinstall.
        Deleting your account does not remove analytics events already sent to
        Mixpanel, which are tied to your device identifier rather than your
        account.
      </p>

      <h2>9. Children&apos;s Privacy</h2>
      <p>
        Tickd is not directed at children under the age of 13. We do not
        knowingly collect personal information from children.
      </p>

      <h2>10. International Users</h2>
      <p>
        Your tasks and schedule are stored on your device and on our server,
        which may be in a different country from yours. When you use the AI
        planner, your request is processed over HTTPS by our enterprise cloud
        AI provider in US-based cloud regions, and the analytics events in
        Section 5 are processed by Mixpanel, which may store them on
        infrastructure outside your country.
      </p>

      <h2>11. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with an updated effective date. Continued use of
        Tickd after changes constitutes acceptance.
      </p>

      <h2>12. Contact Us</h2>
      <p>Questions about this Privacy Policy? Contact us at:</p>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:founder@heywrist.com">founder@heywrist.com</a>
      </p>
      <p><strong>Developer:</strong> Hey Wrist</p>
    </PolicyLayout>
  );
}
