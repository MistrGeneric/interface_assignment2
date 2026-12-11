import figma from "@figma/code-connect";
import { Button } from "./Button";

figma.connect(Button, "https://www.figma.com/design/OaFZuuz4HHcueQZcWa4va7/Airbnb-UI-Kit--Community-?node-id=238-2188&m=dev", {
  props: {
    variant: figma.enum("Type", {
      "Primary": "primary",
      "Secondary": "secondary",
      "Tertiary": "tertiary",
    }),
    size: figma.enum("Size", {
      "Full Width": "l",
      "Small": "s",
    }),
    icon: figma.enum("Icon", {
      "On": "add",
    }),
    children: figma.string("Label"),
  },
  example: ({ variant, size, icon, children }) => (
    <Button variant={variant} size={size} icon={icon === "add" ? "add" : undefined}>{children}</Button>
  ),
});
