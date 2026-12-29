import { SingletonPage } from "@/components/admin/SingletonPage";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  return <SingletonPage slug="settings" saved={saved === "1"} />;
}
