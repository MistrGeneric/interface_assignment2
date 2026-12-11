import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { PropertyTypeTile } from "./PropertyTypeTile";

const meta = {
  title: "Components/PropertyTypeTile",
  component: PropertyTypeTile,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { label: "House" },
  argTypes: {
    spacing: { control: "inline-radio", options: ["default", "compact"] },
  },
} satisfies Meta<typeof PropertyTypeTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-property-type-tile")).toBeInTheDocument();
  },
};

export const AllTypes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      <PropertyTypeTile label="House" />
      <PropertyTypeTile label="Flat" />
      <PropertyTypeTile label="Secondary unit" />
      <PropertyTypeTile label="Boutique hotel" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tiles = canvas.getAllByTestId("ds-property-type-tile");
    await expect(tiles).toHaveLength(4);
  },
};

export const WithDescription: Story = {
  args: {
    label: "House",
    description: "A detached home with its own entrance",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-property-type-tile");
    await expect(tile).toBeInTheDocument();
    await expect(canvas.getByText("A detached home with its own entrance")).toBeInTheDocument();
  },
};

export const CompactSpacing: Story = {
  args: {
    label: "House",
    description: "A detached home with its own entrance",
    spacing: "compact",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tile = canvas.getByTestId("ds-property-type-tile");
    await expect(tile).toBeInTheDocument();
  },
};

export const SpacingComparison: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8, color: "#717171" }}>Default spacing</p>
        <PropertyTypeTile label="House" description="Detached home" />
      </div>
      <div>
        <p style={{ fontSize: 12, marginBottom: 8, color: "#717171" }}>Compact spacing</p>
        <PropertyTypeTile label="Flat" description="Apartment unit" spacing="compact" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tiles = canvas.getAllByTestId("ds-property-type-tile");
    await expect(tiles).toHaveLength(2);
  },
};
