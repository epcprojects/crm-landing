import type { Metadata } from "next";
import { legalDocuments } from "../../legal-content";
import Option2Legal from "../legal";
import { legalMetadata } from "../legal-metadata";

const document = legalDocuments["user-data-deletion-request"];

export const metadata: Metadata = legalMetadata(
  "Data Deletion Instructions | Endpoint Leads",
  document.description,
  "/user-data-deletion-request",
);

export default function Option2UserDataDeletionRequestPage() {
  return <Option2Legal document={document} currentPath="/user-data-deletion-request" />;
}
