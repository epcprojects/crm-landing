import type { Metadata } from "next";
import { legalDocuments } from "../../legal-content";
import Option2Legal from "../legal";
import { legalMetadata } from "../legal-metadata";

const document = legalDocuments["policy-for-automation"];

export const metadata: Metadata = legalMetadata(
  "Terms of Service | EndPoint Leads",
  document.description,
  "/terms-of-service",
);

export default function Option2PolicyForAutomationPage() {
  return <Option2Legal document={document} currentPath="/terms-of-service" />;
}
