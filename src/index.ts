import 'dotenv/config'
import chokidar from 'chokidar'
import { Client, GatewayIntentBits, TextBasedChannel, TextChannel } from 'discord.js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env' })
dotenv.config({ path: '.env.local', override: true })

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
})

const CHANNEL_ID = process.env.CHANNEL_ID as string
const FOLDER_PATH = process.env.FOLDER_PATH as string

client.once('ready', () => {
  console.log('Bot ready')
})

async function sendImage(filePath: string) {
  const channel = await client.channels.fetch(CHANNEL_ID)

  if (!channel || !channel.isTextBased()) return

  if (channel instanceof TextChannel) {
  await channel.send({
    files: [filePath]
  })
}
}

const watcher = chokidar.watch(FOLDER_PATH, {
  ignoreInitial: true,
  awaitWriteFinish: {
    stabilityThreshold: 1000
  }
})

watcher.on('add', async (path: string) => {
  if (!path.match(/\.(jpg|jpeg|png|gif|webp)$/i)) return

  console.log('検知:', path)
  await sendImage(path)
})

client.login(process.env.DISCORD_TOKEN)
