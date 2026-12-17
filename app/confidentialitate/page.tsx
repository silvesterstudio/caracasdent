import type { Metadata } from "next";
import PrivacyNotice from "@/components/PrivacyNotice";

export const metadata: Metadata = {
  title: "Protecția datelor cu caracter personal | Caracaș Dental",
};

export default function PrivacyPage() {
  return <PrivacyNotice />;
}
