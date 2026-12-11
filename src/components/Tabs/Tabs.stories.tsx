/* @ds-generated 7f8139407268b086 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Tabs (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Tabs } from "./Tabs";
import { Icon } from "../Icon/Icon";
import { imageUrl } from "../../assets/images";

const FIGMA_URL =
  "https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=234-3963&m=dev";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A row of tabs that switches between panels of content. Follows the WAI-ARIA tabs pattern with roving tabindex." } },
  },
  args: {
    items: [
      { id: "overview", label: "Overview", content: "One panel per tab. Use the arrow keys to move between tabs." },
      { id: "tokens", label: "Tokens", content: "References semantic tokens only." },
      { id: "policy", label: "Policy", content: "Guards G1–G16 check this." },
    ],
    variant: "underline",
    size: "md",
    orientation: "horizontal",
    iconPosition: "top",
    toggleMode: false,
    fullWidth: false,
    onTabChange: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["underline", "pill"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    iconPosition: { control: "inline-radio", options: ["top", "start", "end"] },
    toggleMode: { control: "boolean" },
    fullWidth: { control: "boolean" },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Underline: Story = {
  args: { variant: "underline" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getByTestId("ds-tabs");
    await expect(tabs).toBeInTheDocument();

    const allTabs = canvas.getAllByRole("tab");
    const firstTab = allTabs[0];
    if (firstTab) {
      await userEvent.click(firstTab);
      await expect(args.onTabChange).toHaveBeenCalled();
    }
  },
};

export const Pill: Story = {
  args: { variant: "pill" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getByTestId("ds-tabs");
    await expect(tabs).toBeInTheDocument();

    const allTabs = canvas.getAllByRole("tab");
    const secondTab = allTabs[1];
    if (secondTab) {
      await userEvent.click(secondTab);
      await expect(args.onTabChange).toHaveBeenCalled();
    }
  },
};

export const WithIcons: Story = {
  args: {
    variant: "underline",
    iconPosition: "top",
    items: [
      { id: "search", label: "Search", icon: <Icon name="search" decorative size="md" />, content: "Search panel" },
      { id: "star", label: "Favorites", icon: <Icon name="star" decorative size="md" />, content: "Favorites panel" },
      { id: "heart", label: "Likes", icon: <Icon name="heart" decorative size="md" />, content: "Likes panel" },
    ],
  },
};

export const WithIconsHorizontal: Story = {
  args: {
    variant: "underline",
    iconPosition: "start",
    items: [
      { id: "search", label: "Search", icon: <Icon name="search" decorative size="md" />, content: "Search panel" },
      { id: "star", label: "Favorites", icon: <Icon name="star" decorative size="md" />, content: "Favorites panel" },
      { id: "heart", label: "Likes", icon: <Icon name="heart" decorative size="md" />, content: "Likes panel" },
    ],
  },
};

export const ToggleMode: Story = {
  args: {
    variant: "pill",
    toggleMode: true,
    items: [
      { id: "off", label: "Off", content: "Toggle is off" },
      { id: "on", label: "On", content: "Toggle is on" },
    ],
  },
};

export const ToggleModeUnderline: Story = {
  args: {
    variant: "underline",
    toggleMode: true,
    items: [
      { id: "false", label: "False", content: "Value is false" },
      { id: "true", label: "True", content: "Value is true" },
    ],
  },
};

export const WithDisabledTab: Story = {
  args: {
    variant: "underline",
    items: [
      { id: "tab1", label: "Active", content: "This tab is active." },
      { id: "tab2", label: "Disabled", content: "This tab is disabled.", disabled: true },
      { id: "tab3", label: "Another", content: "Another active tab." },
    ],
  },
};

export const SmallSize: Story = {
  args: { size: "sm" },
};

export const FullWidthWithIcons: Story = {
  parameters: { layout: "padded" },
  args: {
    variant: "underline",
    iconPosition: "start",
    fullWidth: true,
    items: [
      { id: "all", label: "All", iconSrc: imageUrl("icon-language2x"), content: null },
      { id: "homes", label: "Homes", iconSrc: imageUrl("ui-06-property-type2x"), content: null },
      { id: "hotels", label: "Hotels", iconSrc: imageUrl("ui-08-property-type2x"), content: null },
      { id: "experiences", label: "Experiences", iconSrc: imageUrl("ui-09-callout-icons2x"), content: null },
      { id: "services", label: "Services", iconSrc: imageUrl("ui-10-callout-icons2x"), content: null },
    ],
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const allTabs = canvas.getAllByRole("tab");
    await expect(allTabs).toHaveLength(5);
    await userEvent.click(allTabs[1]!);
    await expect(args.onTabChange).toHaveBeenCalledWith("homes");
  },
};

/** All variants side by side for Figma comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <div>
        <h3 style={{ marginBottom: 8, fontSize: 14, fontWeight: 500 }}>Underline</h3>
        <Tabs {...args} variant="underline" />
      </div>
      <div>
        <h3 style={{ marginBottom: 8, fontSize: 14, fontWeight: 500 }}>Pill</h3>
        <Tabs {...args} variant="pill" />
      </div>
      <div>
        <h3 style={{ marginBottom: 8, fontSize: 14, fontWeight: 500 }}>Toggle Mode (Pill)</h3>
        <Tabs
          {...args}
          variant="pill"
          toggleMode
          items={[
            { id: "off", label: "Off", content: "Off" },
            { id: "on", label: "On", content: "On" },
          ]}
        />
      </div>
    </div>
  ),
};

/* Figma 의 State variant(hover, focus, selected)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
