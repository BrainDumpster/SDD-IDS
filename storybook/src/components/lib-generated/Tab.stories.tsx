/**
 * Storybook: design-spec–generated Tab from `lib/react/ids/tab`
 * (React + CSS Modules, no @base-ui-components).
 *
 * Theme: components/ids-theme.css
 * Spec: components/ids/tab/design-spec.md
 *
 * Nested hierarchy (Ids-prefixed):
 * IdsTabs → IdsTab (repeatable) → IdsTabButton / IdsTabContent
 *
 * CSS selectors: ids-tabs, ids-tab-button, ids-tab-content, …
 */
import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import "../../../../components/ids-theme.css";
import {
  TAB_DOCS_DESCRIPTION,
  TAB_SOURCE_CODE,
} from "./ids-tab.developer-usage";
import {
  IdsTab,
  IdsTabButton,
  IdsTabContent,
  IdsTabs,
  type IdsTabItemInput,
  type IdsTabsProps,
} from "@ids/react/tab";

const baseItems: IdsTabItemInput[] = [
  {
    id: "overview",
    label: "Overview",
    content: "Overview tab content area.",
  },
  {
    id: "security",
    label: "Security",
    content: "Security tab content area.",
    iconSlug: "shield-encrypt-alt",
  },
  {
    id: "alerts",
    label: "Alerts",
    content: "Alerts tab content area with related data.",
  },
];

const overflowItems: IdsTabItemInput[] = [
  { id: "summary", label: "Summary", content: "Summary content." },
  { id: "details", label: "Details", content: "Details content." },
  { id: "settings", label: "Settings", content: "Settings content." },
  { id: "activity", label: "Activity", content: "Activity content." },
  { id: "audit", label: "Audit Trail", content: "Audit trail content." },
  { id: "integrations", label: "Integrations", content: "Integrations content." },
  { id: "policies", label: "Policies", content: "Policies content." },
];

const meta: Meta<IdsTabsProps> = {
  tags: ["autodocs"],
  title: "Components/IDS/Tab",
  component: IdsTabs,
  parameters: {
    docs: {
      canvas: { sourceState: "open" },
      description: {
        component: TAB_DOCS_DESCRIPTION,
      },
      source: {
        type: "code",
        language: "tsx",
        code: TAB_SOURCE_CODE,
      },
    },
  },
  args: {
    items: baseItems,
    type: "secondary",
    surface: "elevated",
    allowAddTab: false,
    addTabLabel: "Add Tab",
    moreLabel: "More",
    defaultActiveItemId: "overview",
  },
  argTypes: {
    type: { control: "select", options: ["primary", "secondary"] },
    variant: { control: "select", options: ["primary", "secondary"] },
    surface: { control: "select", options: ["elevated", "transparent"] },
    allowAddTab: { control: "boolean" },
    addTabLabel: { control: "text" },
    moreLabel: { control: "text" },
  },
  // Default render for args-driven stories; stories with their own `render`
  // (e.g. AddTabDynamic, NestedHierarchy) are unaffected.
  render: (args) => <StatefulIdsTabs {...args} />,
};

export default meta;
type Story = StoryObj<IdsTabsProps>;

/** Stateful host for args-driven stories: owns `items`/`activeItemId` so
 *  add/close/overflow mutations persist. Storybook injects an action-stub
 *  `onAddTab` (a no-op), so the click must be handled here. */
function StatefulIdsTabs(props: IdsTabsProps) {
  const [items, setItems] = useState<IdsTabItemInput[]>(props.items ?? []);
  const [activeId, setActiveId] = useState(props.defaultActiveItemId);
  return (
    <IdsTabs
      {...props}
      items={items}
      overflow
      activeItemId={activeId}
      onActiveItemChange={setActiveId}
      onItemsChange={setItems}
      onAddTab={() => {
        const nextIndex = items.length + 1;
        const id = `new-${nextIndex}`;
        setItems((prev) => [
          ...prev,
          {
            id,
            label: `Tab ${nextIndex}`,
            content: `Content for Tab ${nextIndex}.`,
          },
        ]);
        setActiveId(id);
        props.onAddTab?.();
      }}
    />
  );
}

export const SpecAccurateDesign: Story = {
  name: "Spec Accurate Design",
  args: {
    type: "secondary",
    items: baseItems,
    defaultActiveItemId: "overview",
    allowAddTab: true,
  },
};

export const NestedHierarchy: Story = {
  name: "Nested Hierarchy",
  render: () => (
    <IdsTabs type="secondary" defaultActiveItemId="overview">
      <IdsTab id="overview">
        <IdsTabButton>Overview</IdsTabButton>
        <IdsTabContent>Overview tab content area.</IdsTabContent>
      </IdsTab>
      <IdsTab id="security" iconSlug="shield-encrypt-alt">
        <IdsTabButton>Security</IdsTabButton>
        <IdsTabContent>Security tab content area.</IdsTabContent>
      </IdsTab>
      <IdsTab id="alerts">
        <IdsTabButton>Alerts</IdsTabButton>
        <IdsTabContent>Alerts tab content area with related data.</IdsTabContent>
      </IdsTab>
    </IdsTabs>
  ),
};

export const PrimaryVariant: Story = {
  args: {
    type: "primary",
    items: baseItems,
  },
};

export const TransparentOnGray: Story = {
  args: {
    type: "secondary",
    surface: "transparent",
    items: baseItems,
  },
  render: (args) => (
    <div
      style={{
        maxWidth: 720,
        padding: 16,
        background: "var(--color-background-gray-light)",
      }}
    >
      <IdsTabs {...args} />
    </div>
  ),
};

export const OverflowResponsive: Story = {
  args: {
    items: overflowItems,
    type: "secondary",
    allowAddTab: false,
  },
  render: (args) => {
    const [items, setItems] = useState(args.items ?? overflowItems);
    return (
      <div style={{ maxWidth: 560 }}>
        <IdsTabs {...args} items={items} onItemsChange={setItems} />
      </div>
    );
  },
};

export const AddTabDynamic: Story = {
  render: () => {
    const [items, setItems] = useState(overflowItems.slice(0, 4));

    return (
      <div style={{ maxWidth: 700 }}>
        <IdsTabs
          items={items}
          type="secondary"
          allowAddTab
          addTabLabel="Add Tab"
          onItemsChange={setItems}
          onAddTab={() => {
            const nextIndex = items.length + 1;
            const id = `new-${nextIndex}`;
            setItems((prev) => [
              ...prev,
              {
                id,
                label: `Tab ${nextIndex}`,
                content: `Dynamic tab content for Tab ${nextIndex}.`,
              },
            ]);
          }}
        />
      </div>
    );
  },
};

export const IconAndBadge: Story = {
  args: {
    type: "primary",
    items: [
      {
        id: "overview",
        label: "Overview",
        content: "Overview tab content area.",
        iconSlug: "shield-encrypt-alt",
        badgeCount: 5,
        closable: true,
      },
      {
        id: "security",
        label: "Security",
        content: "Security tab content area.",
        iconSlug: "shield-encrypt-alt",
        badgeCount: 3,
        closable: true,
      },
      {
        id: "alerts",
        label: "Alerts",
        content: "Alerts tab content area with related data.",
        iconSlug: "shield-encrypt-alt",
        badgeCount: 1,
        hasAlert: true,
        closable: true,
      },
      {
        id: "settings",
        label: "Settings",
        content: "Settings content area.",
        iconSlug: "shield-encrypt-alt",
        badgeCount: 0,
        closable: true,
      },
    ],
  },
  render: (args) => {
    const [items, setItems] = useState(args.items ?? []);
    return (
      <IdsTabs
        {...args}
        items={items}
        onItemsChange={setItems}
      />
    );
  },
};
