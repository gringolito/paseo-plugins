import { Platform } from "react-native";

interface ContextMenuEvent {
  preventDefault(): void;
  stopPropagation(): void;
}

/**
 * Pressable props that run `handler` on a right click in place of the browser menu.
 * React Native's types have no `onContextMenu`; react-native-web forwards it to the DOM node.
 */
export function contextMenuProps(handler: () => void): object {
  if (Platform.OS !== "web") return {};
  return {
    onContextMenu: (event: ContextMenuEvent) => {
      event.preventDefault();
      event.stopPropagation();
      handler();
    },
  };
}
