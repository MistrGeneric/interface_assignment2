import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=238-2188&m=dev";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Airbnb UI Kit button with Primary (gradient), Secondary (dark), and Tertiary (outlined) variants." } },
  },
  args: { variant: "primary", size: "l", children: "Button", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "tertiary", "text"] },
    size: { control: "inline-radio", options: ["l", "s"] },
    icon: { control: "select", options: [undefined, "add", "close", "search", "chevron-right", "star", "heart", "share"] },
    loading: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Tertiary: Story = {
  args: { variant: "tertiary" },
};

export const TextVariant: Story = {
  args: { variant: "text", size: "s", children: "Help Centre" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const WithIcon: Story = {
  args: { icon: "chevron-right", children: "Show more" },
};

export const Loading: Story = {
  args: { loading: true, children: "Loading" },
};

export const DisabledState: Story = {
  args: { disabled: true, children: "Disabled" },
};

/** All variants and sizes side by side for Figma comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {(["primary", "secondary", "tertiary"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Button {...args} variant={variant} size="l">
            Full Width
          </Button>
          <Button {...args} variant={variant} size="s">
            Small
          </Button>
        </div>
      ))}
    </div>
  ),
};
