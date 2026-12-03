/**
 * Storybook: design-spec–generated Accordion from `lib/react/ids/accordion`
 * (React + CSS Modules, no @base-ui-components).
 *
 * Theme: components/ids-theme.css
 * Spec: components/ids/accordion/design-spec.md
 *
 * Nested hierarchy (Ids-prefixed):
 * IdsAccordion → IdsAccordionItem → IdsAccordionHeader / IdsAccordionBody →
 * IdsAccordionContent (generic children)
 *
 * CSS selectors: ids-accordion, ids-accordion-header, …
 */
import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { SPEC_ACCURATE_DESIGN_STORY } from "../../../../component-contracts/common/story-meta";
import "../../../../components/ids-theme.css";
import {
  ACCORDION_DOCS_DESCRIPTION,
  ACCORDION_SOURCE_CODE,
  ACCORDION_STORY_SOURCE_CODE,
} from "./ids-accordion.developer-usage";
import {
  IdsAccordion,
  IdsAccordionBody,
  IdsAccordionContent,
  IdsAccordionHeader,
  IdsAccordionItem,
  type IdsAccordionItemInput,
  type IdsAccordionProps,
} from "@ids/react/accordion";
import { IdsLink } from "@ids/react/link";

/**
 * Figma "swap" icon — two stacked shapes with a horizontal exchange arrow
 * (IDS-Design-Library, node 52196-253931 → `.SwapContent` → `swap` instance).
 * Vector paths are the exact Figma geometry; offsets place each vector in the
 * 16×16 frame. Not part of the component — demo content only.
 */
function SwapIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="var(--color-icon-gray-neutral-base)"
      aria-hidden="true"
    >
      <g transform="translate(0 1.7)">
        <path d="M7.5 5.65L7.5 1.3C7.5 0.35 4.95 0 3.75 0C2.45 0 0 0.45 0 1.3L0 11.35C0 12 1.65 12.65 3.75 12.65C5.85 12.65 7.5 12 7.5 11.35L7.5 8.65L6.85 8.65C6.75 8.65 6.7 8.65 6.6 8.65L6.45 8.65L6.45 11.1C6.1 11.3 5.1 11.65 3.7 11.65C2.3 11.65 1.3 11.35 0.95 11.1L0.95 2.75C1.65 3.05 2.7 3.15 3.7 3.15C4.7 3.15 5.75 3 6.45 2.7L6.45 5.6L7.5 5.65ZM3.75 2.2C2.25 2.2 1.3 1.85 1 1.65L1 1.6C1.2 1.4 2.1 1 3.7 1C5.2 1 6.1 1.35 6.35 1.55L6.4 1.6C6.3 1.8 5.4 2.2 3.75 2.2Z" />
        <path d="M12.25 0C11.05 0 8.5 0.4 8.5 1.3L8.5 5.6C8.6 5.6 8.65 5.6 8.75 5.6L9.45 5.6L9.45 2.75C10.15 3.05 11.2 3.2 12.2 3.2C13.2 3.2 14.2 3.05 14.95 2.75L14.95 11.1C14.6 11.3 13.6 11.65 12.2 11.65C10.8 11.65 9.8 11.35 9.45 11.1L9.45 8.65L8.45 8.65L8.45 11.35C8.45 12 10.1 12.65 12.2 12.65C14.3 12.65 15.95 12 15.95 11.35L15.95 1.3C16 0.4 13.55 0 12.25 0ZM9.55 1.6L9.6 1.55C9.85 1.35 10.75 1 12.25 1C13.85 1 14.75 1.4 14.95 1.6L14.95 1.65C14.7 1.85 13.75 2.2 12.2 2.2C10.6 2.2 9.7 1.8 9.55 1.6Z" />
      </g>
      <g transform="translate(1.45 6.25)">
        <path d="M13.1 2.6L10.5 0L9.8 0.7L11.2 2.1L1.9 2.1L3.3 0.7L2.6 0L0 2.6L2.6 5.2L3.3 4.45L1.9 3.1L11.2 3.1L9.8 4.45L10.5 5.2L13.1 2.6Z" />
      </g>
    </svg>
  );
}

/**
 * Figma `.SwapContent` placeholder card — the design-spec example for content
 * inside an expanded panel (IDS-Design-Library, node 52196-253931).
 * brand-lighter-slate bg · brand-strong 1px border · padding-24 · gap-4 rows.
 */
function SwapContentCard() {
  return (
    <div
      style={{
        background: "var(--color-background-brand-lighter-slate)",
        border: "1px solid var(--color-border-brand-strong)",
        padding: "var(--padding-padding-24)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-space-4)",
        color: "var(--color-text-gray-neutral-strong)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-space-8)" }}>
        <SwapIcon />
        <span
          style={{
            fontSize: "var(--font-size-header-6)",
            lineHeight: "var(--font-line-height-line-height-25)",
            fontWeight: 400,
          }}
        >
          Swap content
        </span>
      </div>
      <p
        style={{
          margin: 0,
          fontSize: "var(--font-size-body-3)",
          lineHeight: "var(--font-line-height-line-height-18)",
        }}
      >
        Customize your content by swapping this component with{" "}
        <span style={{ fontWeight: 500, color: "var(--alert-green-600)" }}>
          your local component or one of the defined templates
        </span>
        . Delete it if not needed. Use auto layout in your local component so that it fits the
        container.
      </p>
      <IdsLink
        label="Learn how to swap component"
        type="standalone"
        href="#"
        style={{ alignSelf: "flex-start" }}
      />
    </div>
  );
}

const demoItems: IdsAccordionItemInput[] = [
  {
    value: "network",
    title: "Network configuration",
    content: <SwapContentCard />,
  },
  {
    value: "security",
    title: "Security controls",
    content: <SwapContentCard />,
  },
  {
    value: "integrations",
    title: "Integrations",
    content: <SwapContentCard />,
  },
];

const meta: Meta<IdsAccordionProps> = {
  title: "Components/IDS/Accordion",
  component: IdsAccordion,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      canvas: { sourceState: "open" },
      description: {
        component: ACCORDION_DOCS_DESCRIPTION,
      },
      source: {
        type: "code",
        language: "tsx",
        code: ACCORDION_SOURCE_CODE,
      },
    },
  },
  args: {
    items: demoItems,
    multiple: false,
    chevronPosition: "left",
    variant: "default",
    defaultValue: ["network"],
  },
  argTypes: {
    multiple: {
      control: "boolean",
      description: "When false, only one panel may be open.",
      table: { category: "Props", defaultValue: { summary: "false" } },
    },
    defaultValue: {
      control: "object",
      description: "Uncontrolled initially open panel `value` ids.",
      table: { category: "Props" },
    },
    value: {
      control: false,
      description: "Controlled open panel `value` ids.",
      table: { category: "Props" },
    },
    chevronPosition: {
      control: "radio",
      options: ["left", "right"],
      description: "Chevron placement on the header trigger.",
      table: { category: "Props", defaultValue: { summary: "left" } },
    },
    variant: {
      control: "radio",
      options: ["default", "form"],
      description: "Visual / layout variant.",
      table: { category: "Props", defaultValue: { summary: "default" } },
    },
    items: {
      control: false,
      description: "Convenience API — builds composition parts from an array.",
      table: { category: "Props" },
    },
    children: {
      control: false,
      description: "Composition API — project IdsAccordionItem children.",
      table: { category: "Props" },
    },
    onValueChange: {
      action: "onValueChange",
      description: "Emits open panel `value` ids after toggle.",
      table: { category: "Events" },
    },
    className: {
      control: false,
      table: { category: "Props" },
    },
    width: {
      control: "text",
      description: "Width of the accordion root — fluid (100%) by default.",
      table: { category: "Props", defaultValue: { summary: "100%" } },
    },
    maxWidth: {
      control: "text",
      description: "Max-width of the accordion root.",
      table: { category: "Props" },
    },
    panelMaxHeight: {
      control: "text",
      description: "Max-height of an expanded panel — overflowing content scrolls.",
      table: { category: "Props" },
    },
  },
};

export default meta;
type Story = StoryObj<IdsAccordionProps>;

export const SpecAccurateDesign: Story = {
  name: SPEC_ACCURATE_DESIGN_STORY,
  parameters: {
    docs: {
      description: {
        story:
          "Spec Accurate Design: single-expand, first panel open (`network`), left chevron, default variant — composition markup. Panel content uses the Figma `.SwapContent` placeholder card.",
      },
      source: {
        type: "code",
        language: "tsx",
        code: ACCORDION_STORY_SOURCE_CODE,
      },
    },
  },
  render: (args) => (
    <IdsAccordion {...args} items={undefined} onValueChange={args.onValueChange}>
      <IdsAccordionItem value="network" first>
        <IdsAccordionHeader title="Network configuration" />
        <IdsAccordionBody>
          <IdsAccordionContent>
            <SwapContentCard />
          </IdsAccordionContent>
        </IdsAccordionBody>
      </IdsAccordionItem>

      <IdsAccordionItem value="security">
        <IdsAccordionHeader title="Security controls" />
        <IdsAccordionBody>
          <IdsAccordionContent>
            <SwapContentCard />
          </IdsAccordionContent>
        </IdsAccordionBody>
      </IdsAccordionItem>

      <IdsAccordionItem value="integrations">
        <IdsAccordionHeader title="Integrations" />
        <IdsAccordionBody>
          <IdsAccordionContent>
            <SwapContentCard />
          </IdsAccordionContent>
        </IdsAccordionBody>
      </IdsAccordionItem>
    </IdsAccordion>
  ),
};

export const AllCollapsed: Story = {
  args: {
    defaultValue: [],
  },
};

export const MultiExpanded: Story = {
  args: {
    multiple: true,
    defaultValue: ["network", "security"],
  },
};

export const ChevronRight: Story = {
  args: {
    chevronPosition: "right",
    defaultValue: ["security"],
  },
};

/** Long panel title clamps to two lines; hovering shows the native browser tooltip with the full text. */
export const TruncatedTitleTooltip: Story = {
  name: "Truncated Title Tooltip",
  args: {
    items: [
      {
        value: "long-title",
        title:
          "Network configuration with an unusually long and descriptive panel title that wraps to two lines and then truncates with an ellipsis so the full text is only reachable via the browser tooltip",
        content: "Hover the truncated title to see the full text in a native browser tooltip.",
      },
      ...demoItems,
    ],
    defaultValue: [],
  },
};

