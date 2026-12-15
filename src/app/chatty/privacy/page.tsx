import { Metadata } from "next";
import PolicyLayout from "../../components/PolicyLayout";

export const metadata: Metadata = {
  title: "Sona - Privacy Policy",
  description: "Privacy policy for the Sona app by Hey Wrist",
};

export default function SonaPrivacy() {
  return (
    <PolicyLayout appName="Sona" slug="chatty" title="Privacy Policy">
      <p><strong>Effective Date:</strong> May 1, 2026</p>
      <p><strong>Last Updated:</strong> December 15, 2026</p>

      <p>
        Hey Wrist (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) builds Sona &mdash; an
        AI chat companion for Apple Watch and iPhone. This Privacy Policy
        explains what information Sona accesses, how it is processed, who it is
        shared with, and what controls you have over your data.
      </p>
      <p>
        <strong>In short:</strong>{" "}Sona does not require an account and never
        asks for your name or email, but anything you type or say in a
        message, a name included, is sent as described below. Your messages
        pass through our server, which keeps their text and Sona&apos;s
        replies, to a secure enterprise cloud AI service that generates the
        responses. We use Mixpanel for usage analytics, including the text
        of what you ask Sona, and for crash reports. Conversations,
        persona memory, streaks, and starred messages are stored on your
        device. Apple processes any in-app
        purchases &mdash; we never receive your payment information.
      </p>

      <h2>1. Information Sona Accesses on Your Device</h2>

      <h3>1.1 Microphone (Optional)</h3>
      <p>
        Sona requests microphone access only when you tap the voice button.
        On iPhone, speech is converted to text by Apple&apos;s{" "}
        <code>SFSpeechRecognizer</code> framework, which may recognise it on
        your device or send the audio to Apple&apos;s speech servers (this is
        governed by{" "}
        <a href="https://www.apple.com/legal/privacy/data/en/speech-and-keyboard/" target="_blank" rel="noopener noreferrer">
          Apple&apos;s Speech and Keyboard privacy notice
        </a>
        ); we never receive that audio. On Apple Watch, Sona&apos;s voice
        mode records what you say and sends the recording to our server,
        which passes it to our cloud AI provider&apos;s speech-to-text
        service (Section 2) and returns the text. Our server does not store
        the recording; it keeps the text, as it does for typed messages.
        You can revoke microphone access at any time from iOS Settings
        &rarr; Sona.
      </p>

      <h3>1.2 Camera and Photo Library (Optional)</h3>
      <p>
        On iPhone, Sona requests Camera and Photo Library access only when
        you tap the image-attach button to share a photo with the AI for
        vision analysis. The image you attach is sent to our enterprise
        cloud AI service (see Section 2) so the model can describe it. We
        do not access photos in the background and we do not scan your
        library.
      </p>

      <h3>1.3 Notifications (Optional)</h3>
      <p>
        Sona schedules <strong>local</strong>{" "}notifications for the daily
        prompt. These run entirely on your device through Apple&apos;s
        <code>UNUserNotificationCenter</code>. We do not operate a push
        server; nothing is transmitted to receive a daily prompt.
      </p>

      <h3>1.4 Information Sona Does NOT Access</h3>
      <ul>
        <li>Your name, email address, phone number, or account credentials from your device or Apple ID (Sona never asks for them; anything you type or say yourself is handled as described in Sections 2 and 3)</li>
        <li>Device location (GPS or Location Services)</li>
        <li>Contacts, calendar, or health data</li>
        <li>Browsing history or activity outside the app</li>
        <li>Advertising identifiers (we do not use IDFA)</li>
      </ul>

      <h2>2. AI Processing &mdash; Enterprise Cloud AI Provider</h2>
      <p>
        Sona&apos;s AI personas are powered by a{" "}
        <strong>secure enterprise cloud AI service</strong>, hosted in
        US-based cloud regions and bound by an enterprise data-processing
        agreement. Sona reaches it through our own server, which forwards
        each request to the AI service.
      </p>
      <p>When you send a message, Sona transmits the following over HTTPS:</p>
      <ul>
        <li>The text of your message</li>
        <li>An attached image, if you chose to attach one</li>
        <li>Recent messages from the same conversation, used as context</li>
        <li>The selected persona&apos;s system prompt, including the name and description of a character you created</li>
        <li>The facts saved in Memory: ones you add yourself, and ones Sona saves when you mention something lasting about yourself, such as your name or city (you can undo or delete any of them)</li>
        <li>Your device&apos;s language, region and time zone, and the current time, so answers fit where you are</li>
      </ul>
      <p>
        Sona also sends our server the text of replies you ask it to read
        aloud, which our cloud AI provider&apos;s text-to-speech turns into a
        voice (if that fails, Apple&apos;s voice on your device reads the
        reply instead); the descriptions you write for Image Studio pictures
        and character avatars; and recordings from the Apple Watch&apos;s
        voice mode (Section 1.1).
      </p>
      <p>
        Our server keeps the text of what you send to these AI features and
        of Sona&apos;s replies, to fix problems and improve the app; it is
        not deleted automatically after a set time. It does not keep your
        photos, the pictures Sona makes, or voice recordings. We never sell
        any of it.
      </p>
      <p>
        We do <strong>not</strong>{" "}attach your name, email, IP address
        (beyond what any standard HTTPS request contains), or any account
        information &mdash; Sona has no accounts.
      </p>
      <p>
        <strong>How the AI service uses this data:</strong>{" "}under our
        provider&apos;s published enterprise terms:
      </p>
      <ul>
        <li>Your prompts and completions are <strong>not used to train</strong> the provider&apos;s or its upstream model partners&apos; foundation models.</li>
        <li>Data is processed in the regions specified by the provider for the deployment.</li>
      </ul>
      <p>
        <strong>Web access is restricted.</strong>{" "}Sona&apos;s deployment
        does not give the AI tools the ability to freely browse the open
        internet. The AI cannot fetch arbitrary URLs, sign into services,
        or reach out to third-party APIs on your behalf. Six of the eight
        built-in personas can use the provider&apos;s web search to cite
        up-to-date facts; the search is run by the AI service, based on
        your question, not by your device.
      </p>
      <p>
        <strong>Morning brief pictures.</strong>{" "}When you open a morning
        brief, Sona loads each story&apos;s preview picture from the
        article&apos;s own website, as a browser or a link preview would.
        That website sees an ordinary web request from your device,
        including its IP address. Nothing from your conversations is sent
        with it.
      </p>
      <p>
        <strong>Update notices.</strong>{" "}When you open Sona on iPhone,
        it asks our server whether there is a notice for its version, such
        as an available update. That request carries the app version and
        build, the iOS version, your preferred language and a random number
        used to roll notices out gradually, and nothing from your
        conversations.
      </p>

      <h2>3. Analytics &mdash; Mixpanel</h2>
      <p>
        Sona uses <a href="https://mixpanel.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Mixpanel</a>{" "}
        to understand how the app is used and where to invest engineering
        effort. We send:
      </p>
      <ul>
        <li>A pseudonymous identifier for your device, which links your events together. It is not your name, email or advertising identifier.</li>
        <li>App version, build number, iOS/watchOS version, device model, language settings, your Sona Pro plan, and display and accessibility settings such as Dark Mode, text size, VoiceOver and Reduce Motion</li>
        <li>Event names &mdash; e.g. &quot;conversation created&quot;, &quot;voice opened&quot;, &quot;paywall shown&quot;, &quot;purchase completed&quot;</li>
        <li>Event properties such as persona name, message length, source screen, the website of a source you open, and for a purchase the product, price and currency</li>
        <li>The text of each message you send to Sona, whether you typed it, spoke it or tapped a suggestion, and anything you type when Sona asks what you will use it for. Email addresses and numbers of nine or more digits, such as most phone numbers, are replaced before it is sent, and the text is cut to 255 characters; everything else, names included, is sent as you wrote it.</li>
      </ul>
      <p>
        Mixpanel also estimates your approximate location (city, region and
        country) from your IP address. Sona never reads your device&apos;s
        location.
      </p>
      <p>
        We <strong>never</strong> send Sona&apos;s replies, your persona
        memories, or your photos to Mixpanel.
      </p>
      <p>
        <strong>Question counts:</strong>{" "}Sona&apos;s server also tells
        Mixpanel each time a question is asked, with the app version,
        persona and language, but never your words.
      </p>

      <h2>4. Crash Reporting</h2>
      <p>
        The App Store build of Sona sends crash reports to Mixpanel, the
        same service described in Section 3: the exception type, the
        exception code, the signal, the termination reason, the app build,
        device model and iOS version, and up to ten entries from the top of the crashed
        thread&apos;s stack trace, as code addresses. It also
        sends how long the app froze when it hangs, and a daily count of
        the ways the app closed. It does <strong>not</strong> send
        screenshots, network logs, or any of your conversation content.
      </p>
      <p>
        We also have an internal bug-reporting tool that can send fuller
        diagnostics to <code>bug.heywrist.com</code>. It runs only in
        development builds: the App Store build includes its code but{" "}
        <strong>never starts it</strong>, so an app installed from the App
        Store never contacts that service.
      </p>

      <h2>5. In-App Purchases &mdash; Apple StoreKit</h2>
      <p>
        Sona offers an optional Sona Pro subscription (monthly or yearly)
        and a one-time Sona Pro Lifetime purchase. All payments are
        processed by <strong>Apple</strong> via the App Store using Apple
        StoreKit.
      </p>
      <ul>
        <li>We never receive or store your payment-method details, billing address, or Apple ID.</li>
        <li>Apple sends Sona a signed transaction receipt, which Sona checks on your device using StoreKit 2 to unlock Sona Pro features. Sona also tells Mixpanel when you see the upgrade screen, start a trial, or make, restore or renew a purchase, with the product, price and currency (Section 3).</li>
        <li>Restoring a purchase on a new device contacts Apple, not us.</li>
        <li>Subscriptions auto-renew until cancelled. Manage or cancel at any time in iOS Settings &rarr; your Apple ID &rarr; Subscriptions.</li>
      </ul>
      <p>
        Apple&apos;s handling of your payment data is governed by{" "}
        <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">
          Apple&apos;s Privacy Policy
        </a>
        .
      </p>

      <h2>6. Data Stored on Your Device</h2>
      <p>
        Sona also stores the following data on your device, in the app&apos;s
        sandboxed <code>UserDefaults</code> storage:
      </p>
      <ul>
        <li>Conversation history (your messages and AI replies)</li>
        <li>Persona memory (facts you add, and ones Sona saves when you mention them)</li>
        <li>Streak data and starred messages</li>
        <li>App settings, theme choice, language preference, and notification preferences</li>
        <li>The free-tier daily message counter</li>
      </ul>

      <h2>7. Apple Watch Integration</h2>
      <p>
        Sona&apos;s Apple Watch app stores its own copy of conversations and
        memory in the Watch&apos;s sandboxed storage. Data synced between the
        Apple Watch and iPhone uses Apple&apos;s WatchConnectivity framework
        &mdash; a direct, encrypted, device-to-device channel. For chat,
        voice mode and spoken replies, the Watch connects to our server
        itself, whether or not your iPhone is nearby, and our server sends
        the requests on to the same cloud AI service described in Section 2.
        The Watch passes its usage events to your iPhone, which sends them
        to Mixpanel with its own (Section 3).
      </p>
      <p>
        You can subscribe to Sona Pro Monthly or Yearly on the Watch, and
        Apple processes the payment as described in Section 5. Sona Pro
        Lifetime is sold on iPhone.
      </p>

      <h2>8. No Accounts</h2>
      <p>
        Sona has no sign-up, no login, and no user accounts. There are no
        credentials to lose, reset, or breach. Your purchase entitlement is
        tied to your Apple ID, which Apple manages.
      </p>

      <h2>9. Data Sharing</h2>
      <p>We do not sell, rent, trade, or share your data with third parties for advertising or marketing purposes.</p>
      <p>The only third parties that receive any data from Sona are:</p>
      <ul>
        <li><strong>Our enterprise cloud AI provider</strong> &mdash; to generate AI responses, transcribe the Watch&apos;s voice mode and read replies aloud (Section 2)</li>
        <li><strong>Our hosting providers</strong> &mdash; which run our server and store what it keeps on our behalf (Section 2)</li>
        <li><strong>Mixpanel</strong> &mdash; for usage analytics, including the text of what you ask Sona, and crash reports</li>
        <li><strong>Apple</strong> &mdash; for in-app purchases and standard App Store telemetry (Section 5)</li>
        <li><strong>News sites in your morning brief</strong> &mdash; only the ordinary web request that loads a story&apos;s preview picture (Section 2)</li>
      </ul>

      <h2>10. Your Rights and Controls</h2>
      <ul>
        <li><strong>Delete a single conversation:</strong> swipe left on the conversation list.</li>
        <li><strong>Delete the conversations on your Apple Watch:</strong> in Sona on the Watch, Settings &rarr; &quot;Clear All Chats&quot;.</li>
        <li><strong>Cancel Sona Pro:</strong> iOS Settings &rarr; your Apple ID &rarr; Subscriptions &rarr; Sona &rarr; Cancel.</li>
        <li><strong>Revoke permissions:</strong> iOS Settings &rarr; Sona &rarr; toggle off Microphone, Camera, Photos, or Notifications.</li>
        <li><strong>Delete everything on a device:</strong> uninstall Sona from it. That permanently deletes the conversations, memory, streaks and starred messages stored there; the iPhone app has no button that erases them all at once. One small marker stays in your iCloud Keychain and records only that Sona was installed before.</li>
      </ul>
      <p>
        Deleting data in Sona, or deleting the app, removes it from your
        devices only. It does not remove what our server or Mixpanel has
        already received (Sections 2 to 4).
      </p>
      <p>
        EU/UK residents have the right under GDPR/UK GDPR to access, correct,
        or delete personal data, and to object to processing or restrict it.
        To exercise these rights formally, contact us at{" "}
        <a href="mailto:founder@heywrist.com">founder@heywrist.com</a>.
      </p>
      <p>
        California residents have the right under the CCPA to know, delete,
        and opt out of the &quot;sale&quot; of personal information.
        We do not sell personal information.
      </p>

      <h2>11. Children&apos;s Privacy</h2>
      <p>
        Sona is rated 12+ and is not directed at children under 13. We do
        not knowingly collect personal information from children under 13.
        If you are a parent or guardian and believe your child has used
        Sona, contact us and we will help you delete any associated
        on-device data.
      </p>

      <h2>12. International Users</h2>
      <p>
        Our enterprise cloud AI provider processes prompts in US-based
        cloud regions. Mixpanel is operated in the United States. By
        using Sona you consent to these transfers. Our AI provider and
        Mixpanel rely on Standard Contractual Clauses for cross-border
        transfers from the EU/UK.
      </p>

      <h2>13. Security</h2>
      <p>
        All network requests from Sona use HTTPS with certificate
        validation. The API key embedded in the app is obfuscated to
        slow casual extraction and is not the same key we use server-side
        for unrelated services. Apple&apos;s app sandbox prevents other
        apps on your device from reading Sona&apos;s on-device storage.
      </p>

      <h2>14. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Material
        changes will be reflected in the &quot;Last Updated&quot; date at
        the top, and where the change materially expands the data we
        collect we will surface a notice in the app the next time you open
        it.
      </p>

      <h2>15. Contact Us</h2>
      <p>Questions about this Privacy Policy? Contact us at:</p>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:founder@heywrist.com">founder@heywrist.com</a>
      </p>
      <p><strong>Developer:</strong> Hey Wrist</p>
    </PolicyLayout>
  );
}
