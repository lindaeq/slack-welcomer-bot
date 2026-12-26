# pinkie pie slack bot 💗
a slack welcomer and party bot built using typescript and `@slack/bolt`, deployed on vercel!

- greets new users with `hiya <@user>! 💗` when they join the configured channel
- auto-reacts with a pink heart to every message
- keyword replies
  * custom bot replies whenever **pink** is mentioned, and a fun party phrase whenever **cake**, **party**, or **pie** is mentioned!

## prerequisites
* [node.js](https://nodejs.org) [0.1.80]
* a [vercel](https://vercel.com) account
* a slack app installed in your workspace with bot token scopes (`channels:history`, `chat:write`, `reactions:write`) and event subscriptions enabled (`member_joined_channel`, `message.channels`)

## deployment (vercel)
1. **push & import**
   push your code to github and import the repo into [vercel](https://vercel.com)

2. **add environment variables**
   in your vercel project settings, add:
   ```env
   SLACK_BOT_TOKEN=xoxb-bot-token
   SLACK_SIGNING_SECRET=signing-secret
   CHANNEL_ID=channel-id
