import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callout } from "./Callout";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    title: "Rare find",
    children: "This is a rare opportunity that most guests miss. Book before it is gone.",
    type: "diamond",
    layout: "horizontal",
  },
  argTypes: {
    type: { control: "inline-radio", options: ["diamond", "clock"] },
    layout: { control: "inline-radio", options: ["horizontal", "vertical"] },
    title: { control: "text" },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DiamondHorizontal: Story = {
  args: { type: "diamond", layout: "horizontal" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
  },
};

export const DiamondVertical: Story = {
  args: { type: "diamond", layout: "vertical" },
};

export const ClockHorizontal: Story = {
  args: { type: "clock", layout: "horizontal" },
};

export const ClockVertical: Story = {
  args: { type: "clock", layout: "vertical" },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      {(["diamond", "clock"] as const).map((type) => (
        <div key={type} style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          {(["horizontal", "vertical"] as const).map((layout) => (
            <Callout key={layout} {...args} type={type} layout={layout} />
          ))}
        </div>
      ))}
    </div>
  ),
};
