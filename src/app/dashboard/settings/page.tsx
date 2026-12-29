import { SingletonPage } from "@/components/admin/SingletonPage";

export const dynamic = "force-dynamic";

export default function Page() {
  return <SingletonPage slug="settings" />;
}
