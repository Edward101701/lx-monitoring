import 'dotenv/config';
import { Bot } from 'grammy';
import { createMonitorService } from './services/monitorService.js';
import { createLuxmedScraper } from './services/luxmedScraper.js';
import { createScheduler } from './services/scheduler.js';

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error('TELEGRAM_BOT_TOKEN is not set. Please add it to your .env file.');
  process.exit(1);
}

const bot = new Bot(token);
const monitorService = createMonitorService();
const luxmedScraper = createLuxmedScraper();
const scheduler = createScheduler({ monitorService, luxmedScraper });

bot.command('start', async (ctx) => {
  await ctx.reply(
    'Welcome to Luxmed Monitoring Bot 111!\n\n' +
      'This is a prototype. Use /ping to check connectivity or /help to see available commands.'
  );
});

bot.command('ping', async (ctx) => {
  await ctx.reply('Pong! The bot is alive.');
});

bot.command('help', async (ctx) => {
  await ctx.reply(
    'Available commands:\n' +
      '/start - show intro\n' +
      '/ping - health check\n' +
      '/new - create a new monitor placeholder\n' +
      '/list - list your monitors placeholder\n' +
      '/delete - remove a monitor placeholder'
  );
});

bot.command('new', async (ctx) => {
  const userId = ctx.from?.id;
  if (!userId) {
    await ctx.reply('Unable to identify you.');
    return;
  }

  const monitor = monitorService.createMonitor({ userId, city: 'Warszawa', specialty: 'Dermatologist' });
  await ctx.reply(`Monitor created placeholder: ${monitor.id}`);
});

bot.command('list', async (ctx) => {
  const userId = ctx.from?.id;
  if (!userId) {
    await ctx.reply('Unable to identify you.');
    return;
  }

  const monitors = monitorService.listMonitors(userId);
  if (monitors.length === 0) {
    await ctx.reply('No monitors yet.');
    return;
  }

  const lines = monitors.map((monitor) => `- ${monitor.city} / ${monitor.specialty} (${monitor.status})`);
  await ctx.reply(lines.join('\n'));
});

bot.command('delete', async (ctx) => {
  const userId = ctx.from?.id;
  if (!userId) {
    await ctx.reply('Unable to identify you.');
    return;
  }

  const monitorId = ctx.match?.trim();
  if (!monitorId) {
    await ctx.reply('Please provide a monitor id, for example: /delete 1');
    return;
  }

  monitorService.deleteMonitor(userId, monitorId);
  await ctx.reply(`Monitor ${monitorId} removed.`);
});

bot.on('message', async (ctx) => {
  if (ctx.message.text?.startsWith('/')) {
    return;
  }

  await ctx.reply('The bot is in early prototype mode. Send /help to see supported commands.');
});

await bot.api.setMyCommands([
  { command: 'start', description: 'Start the bot' },
  { command: 'ping', description: 'Health check' },
  { command: 'help', description: 'Show available commands' },
  { command: 'new', description: 'Create a monitor placeholder' },
  { command: 'list', description: 'List your monitors' },
  { command: 'delete', description: 'Delete a monitor by id' }
]);

scheduler.start();

console.log('Luxmed monitoring bot is running...');
await bot.start();
