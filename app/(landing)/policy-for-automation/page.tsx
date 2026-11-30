import type { Metadata } from "next";
import { legalDocuments } from "../../legal-content";
import Option2Legal from "../legal";
import { legalMetadata } from "../legal-metadata";

const document = legalDocuments["policy-for-automation"];

export const metadata: Metadata = legalMetadata(
  "Terms of Service for Automation | Endpoint Leads",
  document.description,
  "/policy-for-automation",
);

export default function Option2PolicyForAutomationPage() {
  return <Option2Legal document={document} currentPath="/policy-for-automation" />;
}
