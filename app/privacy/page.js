import PrivacyInformation from "@/components/PrivacyInformation";

export const metadata = {
  title: "Privacy | Hooked on Tails",
  description: "How Hooked on Tails handles booking inquiries, website analytics, and visitor choices.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy | Hooked on Tails",
    description: "Information about booking inquiries, website analytics, and visitor choices.",
    url: "https://hookedontailsbowfishing.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main>
      <PrivacyInformation />
    </main>
  );
}
