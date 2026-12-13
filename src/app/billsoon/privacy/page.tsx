import { Metadata } from "next";
import PolicyLayout from "../../components/PolicyLayout";

export const metadata: Metadata = {
  title: "Billsoon - Privacy Policy",
  description: "Privacy policy for the Billsoon subscription manager by Hey Wrist",
};

export default function BillsoonPrivacy() {
  return (
    <PolicyLayout appName="Billsoon" slug="billsoon" title="Privacy Policy">
      <p><strong>Effective date:</strong> 18 September 2026</p>
      <p><strong>Last updated:</strong> 13 December 2026</p>

      <p>
        Hey Wrist (&quot;we&quot;, &quot;us&quot;) makes Billsoon, an app for iPhone and Apple
        Watch that keeps track of the subscriptions and recurring bills you tell it about and warns
        you before each one charges. This policy describes what Billsoon stores, what leaves your
        device and what does not.
      </p>

      <p>
        <strong>In short:</strong>{" "}your subscription list lives on your device, and in your own
        iCloud if you turn on sync. Billsoon has no server of its own and no user accounts. It never
        connects to a bank. It does send product-usage analytics and crash reports to Mixpanel, tied
        to a device identifier rather than to your name and described below, and that &mdash; plus
        an exchange-rate lookup from open.er-api.com if you switch on live rates, a bare request that
        carries no identifier and nothing about your subscriptions &mdash; is all it sends to anyone
        other than Apple.
      </p>

      <h2>1. Billsoon does not ask for an account</h2>
      <p>
        There is no sign-up, no email address, no password and no profile. Nothing you enter is tied
        to your identity by us, because we never learn it. That also means there is no account for
        us to delete on request: deleting the app removes everything held locally apart from the
        small install marker described in section 3, and
        <strong> Settings &rsaquo; Delete all my data</strong> inside the app clears the list, the
        history and every scheduled reminder, including the copy in iCloud if you turned sync on.
      </p>

      <h2>2. Billsoon does not connect to your bank</h2>
      <p>
        Billsoon has no bank-linking feature, no card connection, no Open Banking integration and no
        access to your statements. Every subscription in the app is one you typed in or picked from
        the built-in catalogue. It follows that Billsoon cannot see a charge you have not told it
        about, and cannot cancel anything on your behalf.
      </p>

      <h2>3. What stays on your device</h2>
      <p>All of the following is stored locally, in an app group container that only Billsoon and
      its own widgets can read:</p>
      <ul>
        <li>Subscription names, prices, currencies, billing cycles and next-charge dates</li>
        <li>Free-trial end dates</li>
        <li>Category, payment-method label, &ldquo;shared with&rdquo; label and notes</li>
        <li>Price history, the dates you marked paid or skipped and cancellation records</li>
        <li>Your settings: display currency, first day of month, reminder lead time and notification time</li>
      </ul>
      <p>
        A compact summary of the next few weeks of charges is written to the same container so the
        widgets and the Apple Watch app can draw without opening the database. That summary never
        leaves the device except over the Apple Watch link described in section 6.
      </p>
      <p>
        Billsoon also keeps a small install marker in your keychain, holding only a version number
        and the time of the latest install, so that a reinstall is not counted as a new user. It
        syncs through iCloud Keychain if you use it, and it stays after you delete the app.
      </p>

      <h2>4. Analytics (Mixpanel)</h2>
      <p>
        Billsoon sends product-usage events and crash reports to Mixpanel, Inc. so we can tell which
        parts of the app are used, where people get stuck and what breaks. Apart from the optional
        exchange-rate lookup in Section 8, and what goes to Apple or to your own Apple Watch
        (Sections 6, 7 and 10), this is the only transmission the app makes, and it is described
        here rather than buried because it is the one claim a &ldquo;private by design&rdquo; app
        most often gets wrong.
      </p>
      <p><strong>What is sent:</strong></p>
      <ul>
        <li>
          Event names describing an action, for example that a subscription was added, that the
          paywall was shown, that Insights was opened, that a setting was changed or that a purchase
          completed. Events carry shape, not content: <em>which</em> billing cycle and which of the
          six categories was chosen, and whether it is a free trial, not the name of the service;
          <em> how many</em> subscriptions exist, not which ones. A changed setting carries the new
          choice for appearance, reminder lead time and live rates. When a free trial&apos;s
          last-day countdown starts, the event carries how many hours are left. When something
          fails, such as a save, a purchase or an export, the event carries an error code.
        </li>
        <li>
          A device identifier derived from Apple&apos;s <em>identifierForVendor</em>, which links
          your events together, and a random install identifier that the Mixpanel library creates.
          Deleting Billsoon does not always reset the device identifier. Mixpanel also records when
          the identifier was first and last seen and which app version it was using. None of this is
          linked to you by name.
        </li>
        <li>App version and build, device model, iOS version and screen size, device language, the
        language the app is displayed in, whether the event came from the phone or the Watch, a
        per-session identifier, and whether the app came from the App Store or TestFlight.</li>
        <li>
          Context for each event: whether you have Pro and on which plan, light or dark appearance,
          whether you use one of the larger accessibility text sizes, whether notifications are
          allowed, roughly how long ago Billsoon was first opened, and, on the first open, whether
          it is a new install or a reinstall (from the install marker in section 3).
        </li>
        <li>
          Crash and performance reports from Apple&apos;s MetricKit: the crash type, code, signal
          and termination reason, up to ten stack frames from the crashed thread (each a binary
          name and an offset), the app build, iOS version and device type, how long a hang lasted,
          and daily counts of how the app exited. They contain nothing you entered.
        </li>
        <li>
          An approximate location from your IP address. Like most online services, Mixpanel
          receives the IP address the events come from and may use it to estimate your country,
          region and city.
        </li>
      </ul>
      <p><strong>What is never sent:</strong> the names of your subscriptions, their prices or
      currencies, their dates (apart from the hours left in a trial countdown, above), your notes,
      your payment-method and &ldquo;shared with&rdquo; labels, your totals, your contacts, your
      device location (GPS or Location Services), or your name, email address or Apple Account.</p>
      <p>
        Mixpanel processes this on our behalf. See{" "}
        <a href="https://mixpanel.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">
          Mixpanel&apos;s privacy policy
        </a>
        .
      </p>

      <h2>5. Development builds only: the bug reporter</h2>
      <p>
        Builds we run internally include a bug-reporting SDK that can capture a screenshot and
        recent logs when a tester reports a problem. The SDK is also linked into the version
        distributed on the App Store, but only internal debug builds start it; in the App Store
        version it never runs and sends nothing. Because the SDK links Apple&apos;s
        speech frameworks, iOS requires the app to declare microphone and speech-recognition purpose
        strings; Billsoon has no voice feature and never records audio.
      </p>

      <h2>6. Apple Watch</h2>
      <p>
        The Watch app receives the summary described in section 3 from your iPhone over Apple&apos;s
        WatchConnectivity link, which is a direct device-to-device transfer. When you mark a charge
        paid on the Watch, that action is sent back to the phone the same way, and the phone records
        the analytics event on the Watch&apos;s behalf. The Watch app contains no analytics SDK of
        its own.
      </p>

      <h2>7. iCloud sync (optional, Pro, off by default)</h2>
      <p>
        If you turn on iCloud sync, your subscription list is mirrored through{" "}
        <strong>your own private iCloud database</strong>{" "}using Apple&apos;s CloudKit, so it appears
        on your other devices signed in to the same Apple Account. We do not operate that storage,
        cannot read it, and receive nothing from it. Turning sync off returns Billsoon to local-only
        storage. Apple&apos;s handling of iCloud data is governed by{" "}
        <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">
          Apple&apos;s privacy policy
        </a>
        .
      </p>

      <h2>8. Exchange rates (optional, off by default)</h2>
      <p>
        Billsoon ships with a built-in currency rate table so that totals for foreign subscriptions
        work with no network at all. If you switch on <strong>Refresh exchange rates</strong>,
        Billsoon makes a plain HTTPS request to <em>open.er-api.com</em> to fetch current rates.
        That request contains no identifier and no information about your subscriptions; it asks only
        for the public rate table, though, like any website, the service can see the IP address it
        comes from. The setting is off unless you turn it on.
      </p>

      <h2>9. Notifications</h2>
      <p>
        Reminders are local notifications scheduled on your device by the app. There is no push
        server and Billsoon holds no push token. If you decline the notification permission, every
        other part of the app continues to work.
      </p>

      <h2>10. Purchases</h2>
      <p>
        Billsoon Pro is sold through Apple&apos;s In-App Purchase. Apple processes the payment; we
        never see your payment details. The app reads the purchase receipt already on your device to
        decide whether Pro features are unlocked. We record that a purchase, trial start, trial
        conversion or restore happened as an analytics event, with the product identifier and, for a
        completed purchase, its price and currency. These events carry the device identifier
        described in section 4, but not your name or Apple Account.
      </p>

      <h2>11. Export and import</h2>
      <p>
        CSV export writes a file through the system share sheet to wherever you choose. Import reads
        a file you pick. Neither passes through us.
      </p>

      <h2>12. Children</h2>
      <p>
        Billsoon is rated 4+ and contains no objectionable content, but it is a tool for adults
        managing their own bills. We do not knowingly collect personal information from children.
      </p>

      <h2>13. Your rights</h2>
      <p>
        Billsoon has no account on our side. What it sends us is the analytics in section 4, which
        is keyed to a device identifier rather than to your name. If you would like the analytics
        identifier for your install disassociated from collected events, email{" "}
        <a href="mailto:founder@heywrist.com">founder@heywrist.com</a> and we will action it. Deleting
        the app removes what it holds on your device apart from the install marker in section 3, and
        using <strong>Delete all my data</strong> inside it clears your list, its history and your
        reminders, on the device and in your iCloud database if sync is on.
      </p>

      <h2>14. Changes</h2>
      <p>
        If this policy changes in a way that affects what is collected, we will update the date at
        the top and describe the change in the app&apos;s release notes.
      </p>

      <h2>15. Contact</h2>
      <p>
        Hey Wrist &mdash; <a href="mailto:founder@heywrist.com">founder@heywrist.com</a>
      </p>
    </PolicyLayout>
  );
}
