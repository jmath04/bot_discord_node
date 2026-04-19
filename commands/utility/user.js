const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName('user').setDescription("Provides information about the user"),
    async execute(interaction){
        await interaction.reply("Esse comando foi usado pelo user ${interaction.user.username}, que se juntou ao server no dia: ${interaction.user.joinedAt}.");
    },
};

