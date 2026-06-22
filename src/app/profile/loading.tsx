import type { Metadata } from "next";
import { PageLoading } from "@/components/ui/loading";
import { SITE_NAME } from "@/lib/utils";

export const metadata: Metadata = {
  title: "My Profile",
  description: `View and update your ${SITE_NAME} account details.`,
};

export default function ProfileLoading() {
  return <PageLoading />;
}
