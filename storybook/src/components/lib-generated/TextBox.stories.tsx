/**
 * Storybook: design-spec–generated Text Box from `lib/react/ids/text-box`
 * (React + CSS Modules, no @base-ui-components).
 *
 * Theme: components/ids-theme.css
 * Spec: components/ids/text-box/design-spec.md
 *
 * Projection: optional `IdsHelper` / `IdsError` (mutually exclusive).
 */
import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import "../../../../components/ids-theme.css";
import {
  TEXT_BOX_DOCS_DESCRIPTION,
  TEXT_BOX_SOURCE_CODE,
} from "./ids-text-box.developer-usage";
import {
  IdsTextBox,
  type IdsTextBoxProps,
} from "@ids/react/text-box";
import { IdsError, IdsErrorText } from "@ids/react/error";
import { IdsHelper, IdsHelperText } from "@ids/react/helper";

function Box(
  props: IdsTextBoxProps & {
    helper?: React.ReactNode;
    errorText?: React.ReactNode;
  },
) {
  const { helper, errorText, children, ...rest } = props;
  return (
    <IdsTextBox {...rest}>
      {helper != null ? (
        <IdsHelper>
          <IdsHelperText>{helper}</IdsHelperText>
        </IdsHelper>
      ) : null}
      {errorText != null ? (
        <IdsError>
          <IdsErrorText>{errorText}</IdsErrorText>
        </IdsError>
      ) : null}
      {children}
    </IdsTextBox>
  );
}

const meta: Meta<IdsTextBoxProps> = {
  tags: ["autodocs"],
  title: "Components/IDS/Text Box",
  component: IdsTextBox,
  parameters: {
    layout: "centered",
    docs: {
      canvas: { sourceState: "open" },
      description: {
        component: TEXT_BOX_DOCS_DESCRIPTION,
      },
      source: {
        type: "code",
        language: "tsx",
        code: TEXT_BOX_SOURCE_CODE,
      },
    },
  },
  args: {
    componentType: "text-input",
    size: "large",
    state: "default",
    label: "Label:",
    showLabel: true,
    labelPosition: "left",
    showInfoIcon: false,
    required: false,
    placeholder: "Placeholder Text",
    showIcon: true,
    iconName: "mail",
    disabled: false,
    invalid: false,
    selectTextOnFocus: true,
  },
  argTypes: {
    componentType: { control: "select", options: ["text-input", "text-area"] },
    size: { control: "select", options: ["large", "small"] },
    state: {
      control: "select",
      options: ["default", "hover", "selected", "focus", "disabled", "error"],
    },
    disabled: { control: "boolean" },
    invalid: { control: "boolean" },
    showLabel: { control: "boolean" },
    labelPosition: { control: "radio", options: ["left", "top"] },
    showInfoIcon: { control: "boolean" },
    required: { control: "boolean" },
    showIcon: { control: "boolean" },
    selectTextOnFocus: { control: "boolean" },
    onValueChange: { action: "onValueChange" },
  },
};

export default meta;
type Story = StoryObj<IdsTextBoxProps>;

export const SpecAccurateDesign: StoryObj<
  IdsTextBoxProps & { width: number; content: "empty" | "filled" }
> = {
  name: "Spec Accurate Design",
  args: { width: 360, content: "empty" },
  argTypes: {
    width: {
      name: "width",
      description: "Container width in px — the field fills it (clamped 186–700px).",
      control: { type: "number", min: 186, max: 700, step: 1 },
    },
    content: {
      name: "content",
      description: "Empty shows the placeholder; Filled shows a sample value.",
      control: "radio",
      options: ["empty", "filled"],
    },
  },
  parameters: {
    // Top-align so a resized text area grows downward instead of from the centre.
    layout: "padded",
    docs: {
      description: {
        story:
          "The field fills its container. Use the `width` control to change the container width " +
          "(clamped between 186px and 700px) and watch the field follow.",
      },
    },
  },
  render: ({ width, content, ...args }) => {
    const isError = args.state === "error" || args.invalid;
    // Clamp to the 186–700px range even when a value outside it is typed in.
    const clampedWidth = Math.min(700, Math.max(186, Number(width) || 186));
    return (
      <div className="text-box-width-demo">
        {/* Width sizes the field area only — the form label is not counted. */}
        <style>{`.text-box-width-demo [data-ids="ids-text-box"]{width:${clampedWidth}px;max-width:100%;flex:0 0 auto;}`}</style>
        <IdsTextBox
          {...args}
          key={content}
          defaultValue={content === "filled" ? "Filled Text" : undefined}
        >
          {isError ? (
            <IdsError>
              <IdsErrorText>Error message</IdsErrorText>
            </IdsError>
          ) : (
            <IdsHelper>
              <IdsHelperText>Helper text</IdsHelperText>
            </IdsHelper>
          )}
        </IdsTextBox>
      </div>
    );
  },
};

export const StateMatrix: Story = {
  name: "State Matrix",
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(280px, 300px))",
        gap: 16,
      }}
    >
      <Box state="default" value="Filled Text" helper="Helper text" />
      <Box state="hover" value="Filled Text" helper="Helper text" />
      <Box state="selected" value="Filled Text" helper="Helper text" />
      <Box state="focus" value="Filled Text" helper="Helper text" />
      <Box disabled value="Filled Text" helper="Helper text" />
      <Box state="error" placeholder="Placeholder Text" errorText="Error message" />
    </div>
  ),
};

export const TextAreaVariants: Story = {
  name: "Text Area Variants",
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 300 }}>
      <Box
        componentType="text-area"
        state="default"
        placeholder="Default text-area"
        helper="Helper text"
      />
      <Box
        componentType="text-area"
        state="hover"
        placeholder="Hover text-area"
        helper="Helper text"
      />
      <Box
        componentType="text-area"
        state="selected"
        placeholder="Selected text-area"
        helper="Helper text"
      />
      <Box
        componentType="text-area"
        state="focus"
        placeholder="Focus text-area"
        helper="Helper text"
      />
      <Box
        componentType="text-area"
        disabled
        placeholder="Disabled text-area"
        helper="Helper text"
      />
      <Box
        componentType="text-area"
        state="error"
        placeholder="Error text-area"
        errorText="Error message"
      />
    </div>
  ),
};

export const SizeScale: Story = {
  name: "Size Scale",
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 300 }}>
      <Box size="large" placeholder="Large (40)" helper="Helper text" />
      <Box size="small" placeholder="Small (32)" helper="Helper text" />
    </div>
  ),
};

export const WithLabelAndRequired: Story = {
  name: "With Label And Required",
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
      <Box label="Label:" placeholder="Placeholder Text" helper="Helper text" />
      <Box label="Label:" required placeholder="Placeholder Text" helper="Helper text" />
      <Box
        label="Label:"
        showLabel={false}
        placeholder="No visible label (use ariaLabel)"
        ariaLabel="Email"
        helper="Helper text"
      />
    </div>
  ),
};

export const WithHelperAndError: Story = {
  name: "With Helper And Error",
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 300 }}>
      <IdsTextBox label="Email:" placeholder="name@example.com">
        <IdsHelper>
          <IdsHelperText>We will never share your email.</IdsHelperText>
        </IdsHelper>
      </IdsTextBox>
      <IdsTextBox label="Email:" placeholder="name@example.com" invalid>
        <IdsError>
          <IdsErrorText>Enter a valid email address.</IdsErrorText>
        </IdsError>
      </IdsTextBox>
    </div>
  ),
};

export const FocusVisibleAndPointerFocus: Story = {
  name: "Focus Visible And Pointer Focus",
  render: () => (
    <div style={{ display: "grid", gap: 12, maxWidth: 300 }}>
      <p
        style={{
          margin: 0,
          fontSize: 12,
          color: "var(--color-text-gray-neutral)",
        }}
      >
        Click or Tab: the Selected style, brand border with no outer ring. Same for the text area.
      </p>
      <Box value="Focus behavior demo" helper="Helper text" />
      <Box componentType="text-area" value="Focus behavior demo" helper="Helper text" />
    </div>
  ),
};

export const SelectTextOnFocus: Story = {
  name: "Select Text On Focus",
  args: { selectTextOnFocus: true },
  parameters: {
    controls: { include: ["selectTextOnFocus"] },
    docs: {
      description: {
        story:
          "Switch `selectTextOnFocus` in Controls, then click or Tab into the fields. `true` " +
          "(default): the whole value is selected, typing replaces it. `false`: the caret goes to the " +
          "end. No field remembers an earlier selection.",
      },
    },
  },
  render: (args) => (
    <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
      <Box
        label="Location:"
        defaultValue="Boston"
        showIcon={false}
        selectTextOnFocus={args.selectTextOnFocus}
      />
      <Box
        label="Note:"
        componentType="text-area"
        defaultValue="Rack 4, shelf 2. Replace the fan module before the next firmware update."
        showIcon={false}
        selectTextOnFocus={args.selectTextOnFocus}
      />
    </div>
  ),
};

export const Controlled: Story = {
  name: "Controlled",
  render: function ControlledStory() {
    const [value, setValue] = React.useState("Filled Text");
    return (
      <div style={{ display: "grid", gap: 12, maxWidth: 300 }}>
        <IdsTextBox label="Label:" value={value} onValueChange={setValue}>
          <IdsHelper>
            <IdsHelperText>Helper text</IdsHelperText>
          </IdsHelper>
        </IdsTextBox>
        <button type="button" onClick={() => setValue("")}>
          Clear
        </button>
      </div>
    );
  },
};
