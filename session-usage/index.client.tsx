import type { PluginClientContext, PluginSidebarItemProps } from "@getpaseo/plugin/client";
import { SidebarRow } from "@getpaseo/plugin/client/ui";
import { UsageFooter } from "./client/usage-footer";
import { UsageScreen } from "./client/usage-screen";

const SCREEN_ID = "session-usage";
const TITLE = "Session usage";

function UsageSidebarItem({ currentScreen, openScreen }: PluginSidebarItemProps) {
  return <SidebarRow icon="ChartColumn" active={currentScreen?.screenId === SCREEN_ID} onPress={() => openScreen({ screenId: SCREEN_ID })} />;
}

export default function contribute(client: PluginClientContext) {
  const removers = [
    client.addScreen({ id: SCREEN_ID, title: TITLE, Component: UsageScreen }),
    client.addSidebarHeaderItem({ id: "session-usage", title: TITLE, Component: UsageSidebarItem }),
    client.addCommandCenterItem({ id: "open-session-usage", title: "Open session usage", icon: "ChartColumn", context: "global", keywords: ["tokens", "cost", "statistics", "claude", "codex", "providers", "analytics"], onSelect({ openScreen }) { openScreen({ screenId: SCREEN_ID }); } }),
    client.addSidebarFooterItem({ id: "allowance-pace", title: "Session usage bars", Component: UsageFooter }),
  ];
  return () => { for (const remove of removers) void remove(); };
}
