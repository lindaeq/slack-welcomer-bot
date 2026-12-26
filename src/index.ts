import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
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

  // reply when keyword mentioned
  app.message(/\b(cake|party|pie)\b/i, async ({ message, say }) => {
    if (message.subtype === undefined) {
      await say("did someone say party?! let's celebrate!! 🎂🎉");
    }
  });

  await app.start(process.env.PORT || 3000);

  app.logger.info('Your Slack bot is running!');
})();