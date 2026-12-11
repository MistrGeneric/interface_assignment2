import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chips } from "./Chips";

const FIGMA_URL =
  "https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=234-2569&m=dev";

const meta = {
  title: "Components/Chips",
  component: Chips,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A chip represents a small, manageable piece of information or data, such as a tag, keyword, or selected item." } },
  },
  args: { variant: "default", children: "1", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "map"] },
    selected: { control: "boolean" },
    favorited: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Chips>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { variant: "default" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chips");
    await expect(chip).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(chip);
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await userEvent.click(chip);
    await expect(chip).toHaveAttribute("aria-pressed", "false");
  },
};

export const Map: Story = {
  args: { variant: "map", children: "$99" },
};

export const Selected: Story = {
  args: { selected: true },
};

export const Favorited: Story = {
  args: { variant: "map", favorited: true, children: "$99" },
};

export const DisabledState: Story = {
  args: { disabled: true },
};

/** All variants and states side by side for Figma comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Chips {...args} variant="default">1</Chips>
        <Chips {...args} variant="default" selected>1</Chips>
        <Chips {...args} variant="map">$99</Chips>
        <Chips {...args} variant="map" favorited>$99</Chips>
      </div>
    </div>
  ),
};
