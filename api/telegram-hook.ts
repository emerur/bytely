import { VercelRequest, VercelResponse } from "@vercel/node";
import {  NextResponse } from "next/server"
import { Telegraf } from "telegraf";

// Environment variables
const BOT_TOKEN = process.env.BOT_TOKEN; // Replace with your bot token

// Initialize the bot
const bot = new Telegraf(BOT_TOKEN);
// /start handler
export async function handleStartCommand(ctx) {
  const COMMAND = "/start";
  const channelUrl = "t.me/apexxxhpns";
  const targetUrl = "t.me/+ZOcgFDnp5BhjOTdk";

// Welcome message with Markdown formatting
  const reply = `
[Your gateway to rising higher, thinking bigger, and moving faster toward success,
offering elite insights, high energy motivation, and wealth-driven strategies for those who refuse to settle,
with all 2027 paying methods posted for free. Banklogs, cc methods, cashapp flips, linkables etc all for free!

](${targetUrl})
`;

  try {
    await ctx.reply(reply, {
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "Join Bytely Now",
              url: channelUrl,
            },
          ],
        ],
      },
    });
    console.log(`Reply to ${COMMAND} command sent successfully.`);
  } catch (error) {
    console.error(`Something went wrong with the ${COMMAND} command:`, error);
  }
}


// Register the /start command handler
bot.command("start", async (ctx) => {
  await handleStartCommand(ctx);
});

// API route handler
export default async (req: VercelRequest, res: VercelResponse) => {
  try {
    const { body, query } = req;

    // Set webhook if requested
    if (query.setWebhook === "true") {
     const webhookUrl = `${process.env.WEBHOOK_URL}`
    await bot.telegram.setWebhook(webhookUrl)

    return res.status(200).send("OK");
    }

    // Handle incoming updates from Telegram  
      await bot.handleUpdate(body);
  
    return res.status(200).send("OK");
    })
  } catch (error) {
    return res.json({ error: "Internal server error" }, { status: 500 })
  }

  // Acknowledge the request with Telegram
  // res.status(200).send("OK");
};
