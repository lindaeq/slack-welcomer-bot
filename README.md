# pinkie pie slack bot
a slack welcomer and party bot built using typescript and `@slack/bolt`.

- greets new users with `hiya <@user>! 💗` when they join the configured channel
- auto-reacts with a pink heart to every message
- keyword replies
  * custom bot replies whenever **pink** is mentioned, and phrase whenever **cake**, **party**, or **pie** is mentioned.

## prerequisites
* [Node.js](https://nodejs.org) [0.1.4]
* [ngrok](https://ngrok.com) (for local testing) [0.1.8]
* A Slack App installed in your workspace with Bot Token Scopes (`channels:history`, `chat:write`, `reactions:write`) and Event Subscriptions enabled (`member_joined_channel`, `message.channels`) [0.1.1, 0.1.3].

## setup!
1. **install dependencies**
   ```bash
   npm install
