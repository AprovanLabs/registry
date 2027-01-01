import * as React from "react";

/** Selection and arrow-key movement for a row of tabs. */
export function useTabs(count: number) {
  const id = React.useId();
  const [active, setActive] = React.useState(0);

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    const moves: Record<string, number> = {
      ArrowRight: (active + 1) % count,
      ArrowLeft: (active + count - 1) % count,
      Home: 0,
      End: count - 1,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };

  return {
    active,
    list: { role: "tablist", onKeyDown },
    tab: (index: number) => ({
      id: `${id}-tab-${index}`,
      role: "tab",
      type: "button" as const,
      "aria-selected": index === active,
      "aria-controls": `${id}-panel`,
      tabIndex: index === active ? 0 : -1,
      onClick: () => setActive(index),
    }),
    panel: {
      id: `${id}-panel`,
      role: "tabpanel",
      "aria-labelledby": `${id}-tab-${active}`,
    },
  };
}
