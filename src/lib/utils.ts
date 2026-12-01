import { createCn } from "cn/config";

/**
 * Tailwind class merging that knows the project's custom tokens. Without this, `text-helper`
 * (a font size defined in styles.css) is taken for a colour and dropped next to `text-*` colours.
 */
export const cn = createCn({
  extend: { classGroups: { "font-size": [{ text: ["helper"] }] } },
});
