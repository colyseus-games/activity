import { DiscordSDK } from "@discord/embedded-app-sdk";

const CLIENT_ID = "1484262087529336883";
const status = document.getElementById("status");

// Discord hides the page until the SDK reports in, so games don't need the SDK themselves
const sdk = new URLSearchParams(location.search).has("frame_id") ? new DiscordSDK(CLIENT_ID) : undefined;
sdk?.ready().catch(console.error);

/** Who the player is, as a ticket only `game` accepts. `identify` is all a game may ever ask Discord for. */
async function signIn(game) {
  if (!sdk) throw new Error("not inside Discord");
  await sdk.ready();
  const { code } = await sdk.commands.authorize({ client_id: CLIENT_ID, response_type: "code", scope: ["identify"], prompt: "none", state: "" });
  const response = await fetch("/.proxy/colyseus/demos/discord-login/activity", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ game, code }),
  });
  if (!response.ok) throw new Error(`sign-in: ${response.status}`);
  return (await response.json()).ticket;
}

try {
  const response = await fetch(`./games.json?t=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`games.json: ${response.status}`);
  const { current } = await response.json();
  const frame = document.createElement("iframe");
  frame.src = `./${current}/index.html`;
  frame.allow = "autoplay; fullscreen; gamepad";
  frame.onload = () => { status.remove(); frame.focus(); };
  addEventListener("message", async ({ source, origin, data }) => {
    if (source !== frame.contentWindow || origin !== location.origin || data?.type !== "discord-login") return;
    const answer = await signIn(current.split("/")[0]).then((ticket) => ({ ticket }), (err) => {
      console.error(err);
      return { error: "Discord sign-in didn't work. Try again" };
    });
    source.postMessage({ type: "discord-login", ...answer }, origin);
  });
  document.body.append(frame);
} catch (err) {
  console.error(err);
  status.textContent = "The game couldn't load. Close the activity and open it again.";
}
