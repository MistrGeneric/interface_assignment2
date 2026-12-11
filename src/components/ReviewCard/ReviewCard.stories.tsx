import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { ReviewCard } from "./ReviewCard";

const meta = {
  title: "Components/ReviewCard",
  component: ReviewCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Assignment-2?node-id=235-2442",
    },
    docs: {
      description: {
        component:
          "A card displaying a user review with star rating, reviewer name, and review text.",
      },
    },
  },
  args: {
    rating: 4,
    name: "Sarah",
    text: "A review displays a written or graphical evaluation of a product, service, or experience by a user or critic, often including a rating and comments.",
    size: "wide",
  },
} satisfies Meta<typeof ReviewCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-review-card")).toBeInTheDocument();
  },
};

export const Wide: Story = {
  args: {
    size: "wide",
    rating: 5,
    name: "Alex",
    text: "Excellent experience from start to finish. Highly recommended!",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-review-card");
    await expect(card).toBeInTheDocument();
    await expect(card).toHaveClass("ds-review-card--wide");
  },
};

export const Compact: Story = {
  args: {
    size: "compact",
    rating: 3,
    name: "Jordan",
    text: "Good value for the price. The location was convenient and the amenities were adequate for a short stay.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-review-card");
    await expect(card).toBeInTheDocument();
    await expect(card).toHaveClass("ds-review-card--compact");
  },
};

export const ZeroRating: Story = {
  args: {
    rating: 0,
    name: "Guest",
    text: "No rating was provided for this review.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-review-card")).toBeInTheDocument();
  },
};

export const Breakdown: Story = {
  args: {
    variant: "breakdown",
    size: "compact",
    name: "Sarah's Review",
    ratings: [
      { label: "Cleanliness", value: 5 },
      { label: "Location", value: 4 },
      { label: "Value", value: 3 },
      { label: "Communication", value: 5 },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-review-card");
    await expect(card).toBeInTheDocument();
    await expect(card).toHaveClass("ds-review-card--breakdown");
  },
};

export const BreakdownWide: Story = {
  args: {
    variant: "breakdown",
    size: "wide",
    name: "",
    ratings: [
      { label: "Cleanliness", value: 4.9 },
      { label: "Accuracy", value: 5.0 },
      { label: "Communication", value: 5.0 },
      { label: "Location", value: 4.9 },
      { label: "Check-in", value: 5.0 },
      { label: "Value", value: 4.9 },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-review-card");
    await expect(card).toBeInTheDocument();
    await expect(card).toHaveClass("ds-review-card--breakdown");
    await expect(card).toHaveTextContent("4.9");
    await expect(card).toHaveTextContent("5.0");
  },
};
