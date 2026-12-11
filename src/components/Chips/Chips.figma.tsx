import figma from "@figma/code-connect";
import { Chips } from "./Chips";

figma.connect(Chips, "https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=234-2569&m=dev", {
  props: {
    variant: figma.enum("Variant", {
      "Default": "default",
      "Map": "map",
    }),
    selected: figma.boolean("Selected"),
    favorited: figma.boolean("Favorited"),
    children: figma.string("Label"),
  },
  example: ({ variant, selected, favorited, children }) => (
    <Chips variant={variant} selected={selected} favorited={favorited}>{children}</Chips>
  ),
});
