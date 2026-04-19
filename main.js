require('dotenv').config();
const {Client, Events, GatewayIntentBits, Collection, MessageFlags} = require('discord.js');
const fs = require('node:fs');
const path = require('node:path');


const token = process.env.TOKEN;


const client = new Client ({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, (readyClient) => {
    console.log("BOT online ", readyClient.user.tag);
});

client.commands = new Collection();

const folderPath = path.join(__dirname, 'commands'); // pega o caminho atual do projeto e junta com /commands
const commandsFolders = fs.readdirSync(folderPath); // retorna um array com todas as pastas no /commands

for(const folder of commandsFolders){ // percorre o array /commands
    const commandsPath = path.join(folderPath, folder); // junta commands com a pasta de utility ou outra pasta no projeto
    const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js'));
    for ( const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const command = require(filePath); 
        if ( 'data' in command && 'execute' in command){
            client.commands.set(command.data.name, command);
        }
    }
}

client.login(token);



