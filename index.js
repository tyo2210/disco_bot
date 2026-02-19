const { Client, Events, GatewayIntentBits, Collection, MessageFlags } = require('discord.js')
const path = require('node:path')
const fs = require('node:fs')
const { token } = require('./config.json')


const client = new Client({ intents: [GatewayIntentBits.Guilds] })

client.once(Events.ClientReady, (readyClient) => {
	console.log(`Ready! Logged in as ${readyClient.user.tag}`)
})

client.login(token)

client.commands = new Collection()