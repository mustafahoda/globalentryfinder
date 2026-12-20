/**
 * Persistent nav link to Snapslot's signup page. GlobalEntryFinder discloses that the same team
 * runs Snapslot (Footer.tsx, privacy/page.tsx), so the label names Snapslot plainly rather than
 * presenting it as a neutral pick. UTMs let snapslot.co's GA4 attribute signups to this site.
 */
const SIGNUP_URL = "https://snapslot.co/signup";

export function snapslotSignupUrl(campaign: string, content: string) {
  const params = new URLSearchParams({
    utm_source: "globalentryfinder",
    utm_medium: "referral",
    utm_campaign: campaign,
    utm_content: content,
  });
  return `${SIGNUP_URL}?${params.toString()}`;
}

export default function SnapslotSignupLink({ content }: { content: string }) {
  return (
    <a
      href={snapslotSignupUrl("nav_cta", content)}
      target="_blank"
      rel="noopener"
      className="inline-flex items-center rounded-sm px-3 py-1.5 text-sm font-semibold text-bg bg-accent-700 hover:bg-accent-800"
    >
      Get Snapslot alerts
    </a>
  );
}
