import { DiscordSDK } from "@discord/embedded-app-sdk";

const CLIENT_ID = "1484262087529336883";
const status = document.getElementById("status");

// Discord hides the page until the SDK reports in, so games don't need the SDK themselves
if (new URLSearchParams(location.search).has("frame_id")) {
  new DiscordSDK(CLIENT_ID).ready().catch(console.error);
}

try {
  const response = await fetch(`./games.json?t=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`games.json: ${response.status}`);
  const { current } = await response.json();
  const frame = document.createElement("iframe");
  frame.src = `./${current}/index.html`;
  frame.allow = "autoplay; fullscreen; gamepad";
  frame.onload = () => { status.remove(); frame.focus(); };
  document.body.append(frame);
} catch (err) {
  console.error(err);
  status.textContent = "The game couldn't load. Close the activity and open it again.";
}
