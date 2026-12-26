import { App } from "@slack/bolt";
import { VercelReceiver } from "@vercel/slack-bolt";
import { config } from "dotenv";
config();
const receiver = new VercelReceiver();
const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET,
    receiver,
    deferInitialization: true,
});
app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`hiya <@${event.user}>! 💗`);
    }
});
app.message(async ({ message, client }) => {
    if (message.subtype === undefined) {
        await client.reactions.add({
            channel: message.channel,
            name: "pink_heart",
            timestamp: message.ts,
        });
    }
});
// when pink mentioned
app.message(/\bpink\b/i, async ({ message, say }) => {
    if (message.subtype === undefined) {
        await say("pinkie pie?? is that you??");
    }
});
// reply when keyword mentioned
app.message(/\b(cake|party|pie)\b/i, async ({ message, say }) => {
    if (message.subtype === undefined) {
        await say("did someone say party?! let's celebrate!! 🎂🎉");
    }
});
export default { fetch: receiver.fetch };
//# sourceMappingURL=index.js.map