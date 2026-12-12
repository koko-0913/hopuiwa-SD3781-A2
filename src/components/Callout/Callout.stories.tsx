import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callout } from "./Callout";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    title: "Your reservation",
    status: "CANCELED",
    listingTitle: "tiny house, tiny farm",
    reservationCode: "XMPQKAPZ6D",
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
  },
};
