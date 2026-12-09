import { getUserId } from "@/next-auth/getUserId";
import SettingsCom from "@/features/profile/components/SettingsCom";

export default async function SettingsPage() {
  const userId = await getUserId();
  return <SettingsCom userId={userId} />;
}