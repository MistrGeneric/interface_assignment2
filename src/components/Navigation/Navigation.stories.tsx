import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    logo: { control: false },
    avatar: { control: false },
    variant: {
      control: "radio",
      options: ["main", "header", "stays", "stays-expanded"],
    },
  },
  args: {
    onSearch: fn(),
    onLocationClick: fn(),
    onDateClick: fn(),
    onCheckOutClick: fn(),
    onGuestsClick: fn(),
    onBecomeHostClick: fn(),
    onLanguageClick: fn(),
    onMenuClick: fn(),
    onProfileClick: fn(),
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    variant: "main",
    logoHref: "/",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");

    const logoLink = nav.querySelector("a.ds-navigation__logo");
    expect(logoLink).toBeTruthy();
    expect(logoLink?.getAttribute("href")).toBe("/");
    expect(nav.querySelector(".ds-navigation__search-filter")).toBeTruthy();
    expect(nav.querySelector(".ds-navigation__search-guests")).toBeTruthy();
    expect(nav.querySelector(".ds-navigation__search-button")).toBeTruthy();
    expect(nav.querySelector(".ds-navigation__host-link")).toBeTruthy();

    const searchButton = nav.querySelector(".ds-navigation__search-button");
    expect(searchButton).toBeTruthy();
    await userEvent.click(searchButton!);
    expect(args.onSearch).toHaveBeenCalled();

    const filters = nav.querySelectorAll(".ds-navigation__search-filter");
    expect(filters[0]).toBeTruthy();
    await userEvent.click(filters[0] as Element);
    expect(args.onLocationClick).toHaveBeenCalled();

    const guestsButton = nav.querySelector(".ds-navigation__search-guests");
    expect(guestsButton).toBeTruthy();
    await userEvent.click(guestsButton!);
    expect(args.onGuestsClick).toHaveBeenCalled();

    const hostLink = nav.querySelector(".ds-navigation__host-link");
    expect(hostLink).toBeTruthy();
    await userEvent.click(hostLink!);
    expect(args.onBecomeHostClick).toHaveBeenCalled();
  },
};

export const Header: Story = {
  args: {
    variant: "header",
    logoHref: "/",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");

    expect(nav.querySelector(".ds-navigation__search")).toBeNull();
    const logoLink = nav.querySelector("a.ds-navigation__logo");
    expect(logoLink).toBeTruthy();
    expect(logoLink?.getAttribute("href")).toBe("/");
    expect(nav.querySelector(".ds-navigation__host-link")).toBeTruthy();

    const hostLink = nav.querySelector(".ds-navigation__host-link");
    await userEvent.click(hostLink!);
    expect(args.onBecomeHostClick).toHaveBeenCalled();
  },
};

export const Stays: Story = {
  args: {
    variant: "stays",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");

    expect(nav.querySelector(".ds-navigation__search-filter")).toBeTruthy();
    expect(nav.querySelector(".ds-navigation__search-guests")).toBeTruthy();
    expect(nav.querySelector(".ds-navigation__search-button")).toBeTruthy();

    const searchButton = nav.querySelector(".ds-navigation__search-button");
    expect(searchButton).toBeTruthy();
    await userEvent.click(searchButton!);
    expect(args.onSearch).toHaveBeenCalled();

    const filters = nav.querySelectorAll(".ds-navigation__search-filter");
    expect(filters[0]).toBeTruthy();
    await userEvent.click(filters[0] as Element);
    expect(args.onLocationClick).toHaveBeenCalled();
  },
};

export const StaysExpanded: Story = {
  args: {
    variant: "stays-expanded",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");

    const fields = nav.querySelectorAll(".ds-navigation__expanded-field");
    expect(fields.length).toBe(4);

    await userEvent.click(fields[0] as Element);
    expect(args.onLocationClick).toHaveBeenCalled();

    await userEvent.click(fields[1] as Element);
    expect(args.onDateClick).toHaveBeenCalled();

    await userEvent.click(fields[2] as Element);
    expect(args.onCheckOutClick).toHaveBeenCalled();

    await userEvent.click(fields[3] as Element);
    expect(args.onGuestsClick).toHaveBeenCalled();

    const searchButton = nav.querySelector(".ds-navigation__search-button--expanded");
    expect(searchButton).toBeTruthy();
    await userEvent.click(searchButton!);
    expect(args.onSearch).toHaveBeenCalled();
  },
};
