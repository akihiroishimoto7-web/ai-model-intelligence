// 企業ごとの識別色。サイトの中で色相が意味を持つのはここだけ。
// 白地で白文字を載せられる濃さ（大きな数字で 3:1 以上）に揃えている。
export const COMPANY_COLOR: Record<string, string> = {
  openai: "#0B8267",
  anthropic: "#C85A2E",
  "google-deepmind": "#2F6DF0",
  "meta-ai": "#6B3FA0",
  xai: "#3A4358",
  deepseek: "#B3308F",
  mistral: "#B96F00",
  "zhipu-ai": "#0E7490",
  "moonshot-ai": "#4D7C0F",
};

/** 濃紺の面に線を引くときの明るい版。 */
export const COMPANY_COLOR_NIGHT: Record<string, string> = {
  openai: "#45CFA9",
  anthropic: "#FF9A72",
  "google-deepmind": "#86ABFF",
  "meta-ai": "#C3A1F7",
  xai: "#C9D1E4",
  deepseek: "#F586D0",
  mistral: "#F7BA55",
  "zhipu-ai": "#63CBE6",
  "moonshot-ai": "#AEDB63",
};

export const companyColor = (slug: string): string => COMPANY_COLOR[slug] ?? "#424C70";
export const companyColorNight = (slug: string): string => COMPANY_COLOR_NIGHT[slug] ?? "#AEB9DE";
/** 企業・モデルページ上部の帯。識別色を藍に寄せて沈め、白文字を読ませる。 */
export const companyBand = (slug: string): string =>
  `color-mix(in oklab, ${companyColor(slug)} 84%, #0D1438)`;
