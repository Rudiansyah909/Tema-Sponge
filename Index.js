const WebSocket = require('ws');
const chalk = require("chalk");
const wss = new WebSocket.Server({ port: 3000 });

const commands = [
  "/gamerule commandblockoutput false",
  "/gamerule sendcommandfeedback false", 
  "/tickingarea add ~ ~ ~ ~ ~ ~ ToolDroid",
  "execute at @a[tag=!ToolDroid] run fill ~20 ~-2 ~-20 ~-20 ~-2 ~20 air",
  "execute at @a[tag=!ToolDroid] run fill ~20 ~-2 ~-20 ~-20 ~-2 ~20 air",
  "execute at @a[tag=!ToolDroid] run fill ~20 ~-2 ~-20 ~-20 ~-2 ~20 air",
  "title @a title §l§7Raid §fHack",
  "replaceitem entity @a slot.armor.head 0 carved_pumpkin 1 0 {\"minecraft:item_lock\":{ \"mode\": \"lock_in_slot\" }, \"minecraft:keep_on_death\":{}}",
  "execute at @a run replaceitem entity @a slot.weapon.offhand 0 totem_of_undying 1 0 {\"minecraft:item_lock\":{ \"mode\": \"lock_in_slot\" }, \"minecraft:keep_on_death\":{}}",
  "gamemode a @a",
  "/playsound mob.enderdragon.growl @a",
  "say  §l§cby§bRADIT: §o§7 Raid hacked §r",
  "/give @a barrier 999 0 {\"keep_on_death\":{}}",
  "effect @a blindness 9999 255",
  "effect @a nausea 99999 255",
  "execute at @a[tag=!ToolDroid] run summon lightning_bolt ~~1~",
  "playsound ambient.nether_wastes.mood @a",
  "playsound ambient.basalt_deltas.mood @a",
  "/gamerule doimmediaterespawn true",
  "/title @a subtitle §l§f Raid §cHack",
  "tellraw @a {\"rawtext\":[{\"text\":\"§b<TRadit>§r§l§7Team Radit Raid hack\"}]}",
  "/effect @a night_vision 10000 255 true",
  "/particle minecraft:mobflame_single ~ ~ ~",
  "/title @a actionbar §r§l§7Team §eTema Sponge Join Today",
  "/title @a times 3 3 3",
  "playsound mob.endermen.scream @a",
  "/fill ~20 ~9 ~-20 ~-20 ~9 ~20 deny",
  "/replaceitem entity @a slot.hotbar 0 barrier 64 0 {\"keep_on_death\":{}}",
  "/replaceitem entity @a slot.hotbar 1 barrier 64 0 {\"keep_on_death\":{}}",
  "/replaceitem entity @a 2 barrier 64 0 {\"keep_on_death\":{}}",
  "/replaceitem entity @a slot.hotbar 3 barrier 64 0 {\"keep_on_death\":{}}",
  "/replaceitem entity @a slot.hotbar 4 barrier 64 0 {\"keep_on_death\":{}}",
  "/replaceitem entity @a slot.hotbar 5 barrier 64 0 {\"keep_on_death\":{}}",
  "/replaceitem entity @a slot.hotbar 7 barrier 64 0 {\"keep_on_death\":{}}",
  "/replaceitem entity @a slot.hotbar 8 barrier 64 0 {\"keep_on_death\":{}}",
  "/replaceitem entity @a slot.hotbar 9 barrier 64 0 {\"keep_on_death\":{}}",
  "/effect @a mining_fatigue 100 255 true",
  "execute at @a run fill ~1 ~0 ~-1 ~-1 ~1 ~1 air 0 destroy",
  "/effect @a hunger 1000 255 true",
  "/effect @a Weakness 100 255 true",
  "/effect @a slow_falling 10000 255 true",
  "/effect @a darkness 100 255 true",
  "/effect @a conduit_power 10000 255 true",
  "/effect @a haste 10000 255 true",
  "/effect @a Strength 10000 255 true",
  "/effect @a fatal_poison 10000 255 true",
  "/effect @a absorption 1000 250 true",
  "/effect @a health_boost 100 20 true",
  "/effect @a fire_resistance 1000 255 true",
  "/gamerule dodaylightcycle false",
  "/gamerule doimmediaterespawn true",
  "/gamerule showcoordinates false",
  "/gamerule doimmediaterespawn true",
  "/gamerule pvp false",
  "/gamerule doweathercycle false",
  "/gamerule keepinventory false",
  "/gamerule naturalregeneration true",
  "/weather clear",
  "/difficulty hard",
  "/time set day",
  "/playsound mob.wither.shoot @a ~ ~ ~ 100",
  "/playsound ambient.cave @a",
  "/execute as @a at @a run particle minecraft:large_explosion ~ ~ ~",
  "/execute as @a at @a run particle minecraft:dragon_dying_explosion ~ ~ ~",
  "/execute at @a as @a run particle mobflame_single ~ ~ ~",
  "/execute as @a run /particle minecraft:totem_particle ~ ~ ~",
  "/execute as @a run /particle minecraft:lava_particle ~ ~0.5 ~",
  "effect @a slowness 10000 2",
  "/effect @a invisibility 1000 200 true",
  "/execute as @a run summon snowball ~ ~-2~",
  "/execute as @a run fill ~~2~ ~10 ~10 ~10 concrete 15",
  "/execute as @a run fillA ~~2~ ~-15 ~15 ~15 ~15 ~-15 ~-15 concrete 15",
  "/execute as @a run playsound mob.enderdragon.death @a ~ ~ ~ 100000 0.1 10000",
  "camerashake add @a 4.00 100",
  "/execute as @a run fog @a push \"minecraft:fog_the_end\" \"hell\"",
  "/damage @a 99",
  "/scoreboard objectives add Raid dummy \"§l§7Team §cRadit\"",
  "/scoreboard objectives setdisplay list Raid",
  "/scoreboard objectives setdisplay sidebar Raid",
  "/scoreboard players add @a Raid 1",
  "execute as @a run Particle minecraft:blue_flame_particle ~ ~ ~",
  "/playanimation @a animation.zombie.attack_bare_hand a 999",
  "/effect @a blindness 9999 255 true",
  "/effect @a jump_boost 10000 5 true",
  "/gamerule showdeathmessages false",
  "/gamerule firedamage false",
  "/gamerule showscoordenites false",
  "effect @a poison 100 100",
  "/tickingarea add ~ ~ ~ ~ ~ ~ ToolDroidiu",
  "/playsound mob.creeper.say @a",
  "/time add 300"
];

const DELAY_BETWEEN_COMMANDS = 0;
const DELAY_BETWEEN_LOOPS = 0;

wss.on('connection', (ws) => {
  console.log('🎮 Minecraft terhubung! Memulai raid system...');

  let isRunning = true;
  let currentIndex = 0;
  const pending = new Map();

  const sendCommand = (cmd) => {
    const requestId = `cmd-${Date.now()}-${currentIndex}`;
    const packet = {
      header: {
        version: 1,
        requestId,
        messagePurpose: "commandRequest",
        messageType: "commandRequest"
      },
      body: {
        version: 1,
        commandLine: cmd,
        origin: { type: "server" }
      }
    };

    ws.send(JSON.stringify(packet));
    pending.set(requestId, cmd);

    console.log(
      `📤 ${chalk.cyan(`[${currentIndex + 1}/${commands.length}]`)} ` +
      chalk.green(cmd.substring(0, 40) + "...")
    );
  };

  const executeLoop = async () => {
    while (isRunning && currentIndex < commands.length) {
      sendCommand(commands[currentIndex]);
      currentIndex++;
      await new Promise(r => setTimeout(r, DELAY_BETWEEN_COMMANDS));
    }

    if (isRunning) {
      console.log(chalk.yellow('🔄 Loop selesai, mulai ulang...'));
      await new Promise(r => setTimeout(r, DELAY_BETWEEN_LOOPS));
      currentIndex = 0;
      executeLoop();
    }
  };

  ws.on('message', (msg) => {
    try {
      const data = JSON.parse(msg);
      if (data.header.messagePurpose === "commandResponse") {
        const { requestId } = data.header;
        const { statusCode, statusMessage } = data.body;
        const cmd = pending.get(requestId);
        if (!cmd) return;

        if (statusCode === 0) {
          console.log(chalk.gray(`✅ OK: ${cmd}`));
        } else {
          console.log(chalk.red(`⚠️ Gagal (${statusMessage}): ${cmd}`));
        }

        pending.delete(requestId);
      }
    } catch (err) {
      console.error("⚠️ Parse error:", err);
    }
  });

  executeLoop();

  ws.on('close', () => {
    console.log('❌ Koneksi terputus');
    isRunning = false;
  });

  ws.on('error', (err) => {
    console.error('⚠️ Error:', err);
    isRunning = false;
  });
});

console.log('🚀 Raid System Ready (ws://localhost:3000)');
console.log('⚙️  Delay antar command:', DELAY_BETWEEN_COMMANDS + 'ms');
console.log('⚙️  Delay antar loop:', DELAY_BETWEEN_LOOPS + 'ms');
