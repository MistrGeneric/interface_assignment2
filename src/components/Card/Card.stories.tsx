import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=232-1780";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Cards display information and actions on a single topic. Five variants: Default (listing), Sleep (bedroom), Reservation (booking), Confirmation (booking receipt), Map (map overlay).",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "sleep", "reservation", "confirmation", "map"],
    },
    imageCount: {
      control: "number",
      description: "Number of images. Dots hidden when ≤ 1.",
    },
  },
  args: {
    onFavorite: fn(),
    onReserve: fn(),
    onClose: fn(),
    onCardClick: fn(),
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── Default Card ── */
export const Default: Story = {
  args: {
    variant: "default",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    rating: 4.91,
    imageCount: 5,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const heartBtn = canvas.getByRole("button", { name: /favorite/i });
    await args.onFavorite?.();
    expect(heartBtn).toBeInTheDocument();
  },
};

export const DefaultWithDiscount: Story = {
  name: "Default — with discount pricing",
  args: {
    variant: "default",
    title: "Private room in San Francisco",
    subtitle: "Private Room & Balcony-Connected...",
    dates: "Oct 23 - 28",
    price: "$289",
    originalPrice: "$289",
    totalPrice: "$120 total",
    rating: 4.91,
    reviewCount: 484,
    superhost: true,
    imageCount: 5,
  },
};

export const DefaultSingleImage: Story = {
  name: "Default — single image (no dots)",
  args: {
    variant: "default",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    rating: 4.91,
    imageCount: 1,
  },
};

export const DefaultClickable: Story = {
  name: "Default — clickable (href)",
  args: {
    variant: "default",
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    rating: 4.91,
    imageCount: 5,
    href: "/listing/123",
  },
};

/* ── Sleep Card ── */
export const Sleep: Story = {
  args: {
    variant: "sleep",
    title: "Bedroom 2",
    subtitle: "2 single beds",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const SleepClickable: Story = {
  name: "Sleep — clickable (onCardClick)",
  args: {
    variant: "sleep",
    title: "Bedroom 2",
    subtitle: "2 single beds",
    onCardClick: fn(),
  },
};

/* ── Reservation Card ── */
export const Reservation: Story = {
  args: {
    variant: "reservation",
    originalPrice: "$500",
    price: "$440",
    rating: 4.99,
    reviewCount: 337,
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: "1 guest",
    priceBreakdown: [
      { label: "500 x 5 nights", value: "$2,500" },
      { label: "Long stay discount", value: "-$300", discount: true },
      { label: "Cleaning fee", value: "$200" },
      { label: "Service fee", value: "$0" },
    ],
    totalLabel: "Total before taxes",
    totalPrice: "$2,400",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const reserveBtn = canvas.getByRole("button", { name: /reserve/i });
    await args.onReserve?.();
    expect(reserveBtn).toBeInTheDocument();
  },
};

/* ── Confirmation Card ── */
export const Confirmation: Story = {
  args: {
    variant: "confirmation",
    imageSrc: "",
    propertyType: "Entire cabin",
    propertyName: "Glacier Pines Cabin (New Hot Tub Installed!)",
    rating: 4.66,
    reviewCount: 110,
    superhost: true,
    aircoverText: "Your booking is protected by",
    priceBreakdown: [
      { label: "500 x 5 nights", value: "$2,500" },
      { label: "Long stay discount", value: "$2,500" },
      { label: "Cleaning fee", value: "$200" },
      { label: "Service fee", value: "$0" },
    ],
    totalLabel: "Total (USD)",
    totalPrice: "$2,400",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

/* ── Map Card ── */
export const Map: Story = {
  args: {
    variant: "map",
    title: "Groveland, California",
    price: "$289",
    dates: "Apr 17-22",
    rating: 4.91,
    imageCount: 5,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    const closeBtn = canvas.getByRole("button", { name: /close/i });
    await args.onClose?.();
    expect(closeBtn).toBeInTheDocument();
    const heartBtn = canvas.getByRole("button", { name: /favorite/i });
    await args.onFavorite?.();
    expect(heartBtn).toBeInTheDocument();
  },
};

export const MapSingleImage: Story = {
  name: "Map — single image (no dots)",
  args: {
    variant: "map",
    title: "Groveland, California",
    price: "$289",
    dates: "Apr 17-22",
    rating: 4.91,
    imageCount: 1,
  },
};

export const MapClickable: Story = {
  name: "Map — clickable (href)",
  args: {
    variant: "map",
    title: "Groveland, California",
    price: "$289",
    dates: "Apr 17-22",
    rating: 4.91,
    imageCount: 5,
    href: "/listing/456",
  },
};
