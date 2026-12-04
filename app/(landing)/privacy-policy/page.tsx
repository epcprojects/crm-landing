import type { Metadata } from "next";
import { legalDocuments } from "../../legal-content";
import Option2Legal from "../legal";
import { legalMetadata } from "../legal-metadata";

const document = legalDocuments["privacy-policy"];

export const metadata: Metadata = legalMetadata(
  "Privacy Policy | EndPoint Leads",
  document.description,
  "/privacy-policy",
);

export default function Option2PrivacyPolicyPage() {
  return <Option2Legal document={document} currentPath="/privacy-policy" />;
}
