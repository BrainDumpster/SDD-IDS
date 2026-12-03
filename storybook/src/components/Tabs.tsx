import { Menu } from "@base-ui-components/react/menu";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import shapeXIcon from "../../../assets/icons/shape-x.svg";
import { IdsIcon } from "@ids/react/icon";
import synapseMenuStyles from "./SynapseDropdownActionMenu.module.css";
import styles from "./Tabs.module.css";
import { Icon } from "./Icon";
import { IdsIconButton } from "./IdsIconButton";
import { Badge } from "./Badge";
import {
  computeTabOverflowMenuItems,
  computeTabOverflowVisibleCount,
  TAB_OVERFLOW_MORE_ICON_SIZE_PX,
  TAB_OVERFLOW_MORE_ICON_SLUG,
} from "../../../component-contracts/ids/tab.contract";

export interface TabItem {
  id: string;
  label: string;
  panel: ReactNode;
  icon?: ReactNode;
  closable?: boolean;
  disabled?: boolean;
  badgeCount?: number;
}

export type TabsSurface = "elevated" | "transparent";

interface TabsProps {
  items: TabItem[];
  defaultActiveTabId?: string;
  showAddTab?: boolean;
  onAddTab?: () => void;
  /** Fired when internal tab order/content changes (overflow swap, close). */
  onItemsChange?: (items: TabItem[]) => void;
  addTabLabel?: string;
  minTabWidth?: number;
  maxTabWidth?: number;
  variant?: "primary" | "secondary";
  /** Figma `transparent` axis: idle fills clear vs `var(--color-background-surface-secondary)`. */
  surface?: TabsSurface;
  moreLabel?: string;
  /** `synapse` → Nav Tab chrome (32px, closable defaults, `shape-plus` add). */
  programme?: "ids" | "synapse";
}

export function Tabs({
  items,
  defaultActiveTabId,
  showAddTab = false,
  onAddTab,
  onItemsChange,
  addTabLabel = "Add Tab",
  minTabWidth = 80,
  maxTabWidth = 250,
  variant = "secondary",
  surface = "elevated",
  moreLabel = "More",
  programme = "ids",
}: TabsProps) {
  const isSynapse = programme === "synapse";
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [tabs, setTabs] = useState<TabItem[]>(items);
  const [activeTabId, setActiveTabId] = useState<string>(
    defaultActiveTabId ?? items[0]?.id ?? "",
  );
  const [visibleCount, setVisibleCount] = useState<number>(items.length);

  useLayoutEffect(() => {
    setTabs(items);
    setActiveTabId((current: string) =>
      items.some((t) => t.id === current)
        ? current
        : (defaultActiveTabId ?? items[0]?.id ?? ""),
    );
  }, [items, defaultActiveTabId]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const recomputeVisibleCount = () => {
      const available = list.clientWidth;
      setVisibleCount(
        computeTabOverflowVisibleCount({
          containerWidth: available,
          itemCount: tabs.length,
          overflow: true,
          allowAddTab: showAddTab,
          addTabLabel,
          minTabWidth,
          addTabReservePx: showAddTab && isSynapse ? 36 : undefined,
        }),
      );
    };

    recomputeVisibleCount();
    const ro = new ResizeObserver(recomputeVisibleCount);
    ro.observe(list);
    return () => ro.disconnect();
  }, [tabs.length, showAddTab, minTabWidth, addTabLabel, isSynapse]);

  const { visibleTabs, hiddenTabs } = useMemo(() => {
    if (tabs.length <= visibleCount) return { visibleTabs: tabs, hiddenTabs: [] };
    return {
      visibleTabs: tabs.slice(0, visibleCount),
      hiddenTabs: tabs.slice(visibleCount),
    };
  }, [tabs, visibleCount]);

  const overflowMenuTabs = useMemo(
    () => computeTabOverflowMenuItems(hiddenTabs, activeTabId),
    [hiddenTabs, activeTabId],
  );

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  const closeTab = (id: string) => {
    if (tabs.length <= 1) return;
    const idx = tabs.findIndex((t) => t.id === id);
    if (idx < 0) return;
    const nextTabs = tabs.filter((t) => t.id !== id);
    setTabs(nextTabs);
    onItemsChange?.(nextTabs);
    if (activeTabId === id) {
      const nextActive = nextTabs[idx] ?? nextTabs[idx - 1] ?? nextTabs[0];
      if (nextActive) setActiveTabId(nextActive.id);
    }
  };

  const handleVisibleTabSelect = (id: string) => {
    setActiveTabId(id);
  };

  const handleHiddenTabSelect = (id: string) => {
    // Swap the selected hidden tab with the last visible tab (the one next
    // to the More trigger); the displaced tab moves into the menu.
    const idx = tabs.findIndex((t) => t.id === id);
    if (idx >= visibleCount) {
      const swapIdx = Math.max(0, visibleCount - 1);
      const next = [...tabs];
      next[swapIdx] = tabs[idx]!;
      next[idx] = tabs[swapIdx]!;
      setTabs(next);
      onItemsChange?.(next);
    }
    setActiveTabId(id);
  };

  const addCounterRef = useRef(0);

  const handleAddTab = () => {
    // Always append locally — the button must work even when the consumer
    // didn't wire onAddTab (Storybook also injects an action-stub `onAddTab`,
    // so a truthy prop doesn't guarantee a real handler). A consumer that
    // appends via `onAddTab` resyncs through the `items` effect — net one tab.
    const nextIndex = tabs.length + 1;
    const id = `tab-added-${++addCounterRef.current}`;
    setTabs([
      ...tabs,
      {
        id,
        label: `Tab ${nextIndex}`,
        panel: `Content for Tab ${nextIndex}.`,
      },
    ]);
    if (onAddTab) {
      onAddTab();
    } else {
      setActiveTabId(id);
    }
  };

  return (
    <div
      ref={rootRef}
      className={[styles.root, isSynapse ? styles.programmeSynapse : ""].filter(Boolean).join(" ")}
      data-surface={surface}
      data-programme={programme}
    >
      <div ref={listRef} className={styles.listWrap}>
        <div className={styles.list} role="tablist" aria-label="Tabs">
          {visibleTabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-controls={`panel-${item.id}`}
              aria-selected={activeTabId === item.id}
              disabled={item.disabled}
              className={[
                styles.tab,
                variant === "primary" ? styles.tabPrimary : styles.tabSecondary,
                activeTabId === item.id ? styles.selected : "",
              ].join(" ")}
              style={{ minWidth: `${minTabWidth}px`, maxWidth: `${maxTabWidth}px` }}
              onClick={() => handleVisibleTabSelect(item.id)}
            >
              <span className={styles.tabInner}>
                {item.icon ? <span className={styles.tabIcon}>{item.icon}</span> : null}
                <span className={styles.tabLabel}>{item.label}</span>
                {item.badgeCount !== undefined && item.badgeCount > 0 ? (
                  <Badge value={item.badgeCount} />
                ) : null}
              </span>
              {(item.closable ?? isSynapse) ? (
                isSynapse ? (
                  /* Synapse keeps the spec's padded shape-x span close. */
                  <span
                    className={styles.close}
                    role="button"
                    aria-label={`Close ${item.label}`}
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation();
                      closeTab(item.id);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        closeTab(item.id);
                      }
                    }}
                  >
                    <img src={shapeXIcon} alt="" className={styles.closeIcon} />
                  </span>
                ) : (
                  /* Design-spec TabClose: IDS Icon Button (ghost neutral · small).
                     click + keydown stopped so the tab doesn't select. */
                  <IdsIconButton
                    className={styles.closeButton}
                    variant="ghostNeutral"
                    size="small"
                    shape="ctrl-close-16"
                    ariaLabel={`Close ${item.label}`}
                    data-slot="ids-tab-button-close"
                    onClick={(e) => {
                      e.stopPropagation();
                      closeTab(item.id);
                    }}
                    onKeyDown={(e) => e.stopPropagation()}
                  />
                )
              ) : null}
            </button>
          ))}

          {hiddenTabs.length > 0 ? (
            <Menu.Root>
              <Menu.Trigger
                className={[
                  styles.moreTrigger,
                  variant === "primary"
                    ? styles.moreTriggerPrimary
                    : styles.moreTriggerSecondary,
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-label="More tabs"
              >
                {moreLabel}
                <Icon
                  shapeName={TAB_OVERFLOW_MORE_ICON_SLUG}
                  size={TAB_OVERFLOW_MORE_ICON_SIZE_PX}
                  className={styles.moreIcon}
                />
              </Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner side="bottom" align="end" sideOffset={4}>
                  <Menu.Popup
                    className={isSynapse ? synapseMenuStyles.popup : styles.moreMenu}
                  >
                    {overflowMenuTabs.map((tab) => (
                      <Menu.Item
                        key={tab.id}
                        className={isSynapse ? synapseMenuStyles.optionRow : styles.moreItem}
                        onClick={() => handleHiddenTabSelect(tab.id)}
                      >
                        {tab.label}
                      </Menu.Item>
                    ))}
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          ) : null}

          {showAddTab ? (
            <button
              type="button"
              className={[
                styles.addButton,
                variant === "primary" ? styles.addButtonPrimary : styles.addButtonSecondary,
              ].join(" ")}
              aria-label={addTabLabel}
              onClick={handleAddTab}
            >
              <IdsIcon
                shape={isSynapse ? "shape-plus" : "state-add-circ-solid-ko"}
                size={isSynapse ? 12 : 16}
                color="currentColor"
                className={styles.addIcon}
              />
              {isSynapse ? null : <span className={styles.addLabel}>{addTabLabel}</span>}
            </button>
          ) : null}
        </div>
      </div>

      {activeTab ? (
        <div
          id={`panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
          className={styles.panel}
        >
          {activeTab.panel}
        </div>
      ) : null}
    </div>
  );
}
