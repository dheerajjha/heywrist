// Apple's "Download on the App Store" badge, served from this site rather than
// hotlinked. The import puts it under /_next/, which works on every host.
import badge from "@/assets/app-store-badge.svg";

export default function AppStoreBadge({
  href,
  appName,
  className = "h-14",
}: {
  href: string;
  appName: string;
  className?: string;
}) {
  return (
    <a href={href} className="inline-block" aria-label={`Download ${appName} on the App Store`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={badge.src}
        width={badge.width}
        height={badge.height}
        alt="Download on the App Store"
        className={`w-auto ${className}`}
      />
    </a>
  );
}
