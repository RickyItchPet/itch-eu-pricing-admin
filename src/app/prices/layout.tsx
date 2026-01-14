import { Header } from "@components/header";
import { SidebarTitle } from "@components/sidebar-title/SidebarTitle";
import { authProviderServer } from "@providers/auth-provider/auth-provider.server";
import { ThemedLayout } from "@refinedev/mui";
import { redirect } from "next/navigation";

export default async function Layout({ children }: React.PropsWithChildren) {
  const { authenticated, redirectTo } = await authProviderServer.check();

  if (!authenticated) {
    redirect(redirectTo || "/login");
  }

  return (
    <ThemedLayout Header={Header} Title={SidebarTitle}>
      {children}
    </ThemedLayout>
  );
}
