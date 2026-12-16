import PageLayout from '../../ui/PageLayout';
import BackToProcjectsButton from '../../ui/BackToProcjectsButton';

export default function Page() {
  return (
    <PageLayout>
      <div className="max-w-5xl m-auto sm:p-6 md:p-8 lg:p-0">
        <BackToProcjectsButton />
        <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
        <h2 className="p-4 md:p-0 text-3xl mb-4">Effective Date: 2026.12.16</h2>
        <h2 className="p-4 md:p-0 text-3xl mb-4">1. Introduction</h2>
        <p className="mb-4">
          Welcome to Sliding Puzzle (&ldquo;the App&ldquo;). Your privacy is
          important to us. This Privacy Policy explains how we handle your data
          when you use our mobile application.
        </p>

        <h2 className="p-4 md:p-0 text-3xl mb-4">
          2. Data Collection and Usage
        </h2>
        <p className="mb-4">
          We run no servers and no user accounts, and we receive no personal
          data through the App. Your progress, coins, settings and the IDs of
          your purchases are saved on your device. If your device makes backups
          with Apple or Google, they may include this data, under your agreement
          with that company. Earlier versions of the App used Firebase
          Analytics, Firebase Crashlytics and RevenueCat. Version 2.0 and later
          use none of them. However, we use third-party services that may
          collect data to improve the app experience.
        </p>

        <h2 className="p-4 md:p-0 text-3xl mb-4">3. Third-Party Services</h2>
        <p className="mb-4">The App uses the following third-party services:</p>
        <ul className="mb-4 list-disc list-inside">
          <li className="mb-2">
            <strong>AdMob:</strong> The App shows ads through Google AdMob. To
            show and measure ads and to prevent fraud, Google may collect and
            use:
            <ul className="ml-8 list-disc list-inside mb-4">
              <li>device identifiers, such as the advertising ID</li>
              <li>your IP address, which can show your approximate location</li>
              <li>
                how you use the App and the ads, such as app launches, taps and
                video views
              </li>
              <li>crash and performance information</li>
            </ul>
            You can learn more by visiting Google&apos;s Privacy Policy:{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-tertiary"
            >
              Google Privacy Policy
            </a>
            .
          </li>
        </ul>

        <h2 className="p-4 md:p-0 text-3xl mb-4">4. Your choices about ads</h2>
        <ul className="list-disc list-inside mb-4">
          <li>
            Where the law requires it, the App asks for your consent before it
            shows ads. You can change your answer at any time in the App, under
            Settings → Privacy options.
          </li>
          <li>
            On Android, you can reset or delete your advertising ID in your
            phone&apos;s privacy settings, under Ads.
          </li>
          <li>
            The &quot;Remove ads&quot; purchase stops the ads between levels.
            Ads you choose to watch for a reward remain available, so data may
            still be handled as described above.
          </li>
        </ul>

        <h2 className="p-4 md:p-0 text-3xl mb-4">5. Your photos</h2>
        <p className="mb-4">
          You can choose a photo from your device to play with. The App uses
          your device&apos;s own photo picker, so it sees only the photo you
          choose, never your library. It keeps a smaller copy of that photo in
          its own storage on your device, without the place or other details
          stored in the photo. The App never sends the photo to us or anyone
          else. On iPhone, your device&apos;s own backup may include it; on
          Android, it is left out of the backup. You can remove it at any time
          in the App, under Pictures → Remove photo.
        </p>

        <h2 className="p-4 md:p-0 text-3xl mb-4">
          6. Cookies and Tracking Technologies
        </h2>
        <p className="mb-4">
          AdMob may use cookies and similar tracking technologies to collect and
          analyze user data. You can manage ad personalization&apos;s ad
          settings:{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-tertiary"
          >
            Google Ad Settings
          </a>
          .
        </p>

        <h2 className="p-4 md:p-0 text-3xl mb-4">7. Children&apos;s Privacy</h2>
        <p className="mb-4">
          Our app is not directed at children under the age of 13. If you are a
          parent or guardian and believe that your child has provided personal
          data, please contact us, and we will take appropriate action.
        </p>

        <h2 className="p-4 md:p-0 text-3xl mb-4">
          8. User Rights and Data Control
        </h2>
        <p className="mb-4">
          Everything the App saves is on your device. Uninstalling the App
          deletes it there; copies in your device backups are managed in your
          Apple or Google account. Depending on where you live, you may have the
          right to access, correct or delete personal data, to withdraw consent,
          and to complain to your data protection authority. For data held by
          Google or Apple, please use their privacy tools. For anything else,
          write to us.
        </p>

        <h2 className="p-4 md:p-0 text-3xl mb-4">
          9. Changes to This Privacy Policy
        </h2>
        <p className="mb-4">
          We may update this Privacy Policy from time to time. Any changes will
          be posted within the app or on our official website. Your continued
          use of the App constitutes acceptance of the updated Privacy Policy.
        </p>

        <h2 className="p-4 md:p-0 text-3xl mb-4">10. Contact Information</h2>
        <p className="mb-4">
          If you have any questions or concerns regarding this Privacy Policy,
          please contact us at:{' '}
          <a className="text-tertiary" href="mailto:svetlin.dev@gmail.com">
            svetlin.dev@gmail.com
          </a>
          .
        </p>
      </div>
    </PageLayout>
  );
}
