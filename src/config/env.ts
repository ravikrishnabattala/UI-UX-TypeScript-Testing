import "dotenv/config";

export type BrowserName = "chromium" | "firefox" | "webkit";

const browserValue = process.env.BROWSER ?? "chromium";

const supportedBrowsers: BrowserName[] = [
    "chromium",
    "firefox",
    "webkit"
];

if (!supportedBrowsers.includes(browserValue as BrowserName)) {
    throw new Error(`Unsupported browser: ${browserValue}`);
}

export const env = {

    baseUrl: process.env.BASE_URL ?? "https://www.saucedemo.com/",

    browser: browserValue as BrowserName,

    headless: (process.env.HEADLESS ?? "true").toLowerCase() !== "false"

};