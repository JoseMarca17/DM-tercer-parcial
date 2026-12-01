import Feather from "@expo/vector-icons/Feather";
import type { ComponentProps } from "react";

type Props = {
  name: ComponentProps<typeof Feather>["name"];
  size?: number;
  color?: string;
};

export const AppIcon = ({ name, size, color }: Props) => (
  <Feather name={name} size={size} color={color} />
);
