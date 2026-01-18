import { ThemeConfig } from "antd";
import Colors from "../colors";
export interface CustomThemeConfig extends ThemeConfig {
  primaryColor?: string;
  fontFamily?: string;
}

export const customTheme: CustomThemeConfig = {
  primaryColor: "#F7941D",
};

export const components: any = {
  Input: {
    activeBorderColor: Colors.LightGray,
    hoverBorderColor: Colors.Secondary,
  },
  Button: {
    defaultBg: Colors.Secondary,
    defaultColor: "white",
    primaryColor: Colors.Secondary,
  },
};
