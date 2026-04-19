const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName('server').setDescription('da informacoes do servidor'),
    async execute(interaction){
        await interaction.reply(`
            nome do servidor: ${interaction.guild.name} \n
            numero de membros: ${interaction.guild.memberCount} 
            `);
    },
};