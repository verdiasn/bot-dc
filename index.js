const { Client, GatewayIntentBits, ActivityType } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent 
    ]
});

const prefix = "$";

// Event clientReady untuk v15+
client.on("clientReady", () => {
    console.log(`${client.user.username} is online!`);

    client.user.setActivity("$ is my prefix", {
        type: ActivityType.Streaming,
        url: "https://www.twitch.tv/charistn567"
    });
});

client.on("messageCreate", async (message) => {
    if (message.author.bot || !message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === "ping") {
        const aA = await message.channel.send("Pinging....");
        
        const latency = aA.createdTimestamp - message.createdTimestamp;
        const apiLatency = Math.round(client.ws.ping);

        await aA.edit(`Pong!\nLatency is ${latency}ms\nAPI Latency is ${apiLatency}ms`);
    }

    if (command === "hello") {
        message.channel.send(`Hello ${message.author.username}`);
    }

    if (message.content.toLowerCase() === `${prefix}how are you`) {
        message.channel.send("I'm fine thank you! And you?");
    }
});

client.login("token-discord-anda-di-sini");
