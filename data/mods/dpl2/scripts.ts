export const Scripts: ModdedBattleScriptsData = {
inherit: 'gen9',
	gen: 9,
    init() {
		delete this.modData("Learnsets", "emboar").learnset.slackoff;
		delete this.modData("Learnsets", "beedrill").learnset.roost;
		delete this.modData("Learnsets", "hydreigon").learnset.roost;
		delete this.modData("Learnsets", "umbreon").learnset.playrough;
		delete this.modData("Learnsets", "leafeon").learnset.playrough;
		delete this.modData("Learnsets", "glaceon").learnset.playrough;
		delete this.modData("Learnsets", "espeon").learnset.playrough;
		delete this.modData("Learnsets", "flareon").learnset.playrough;
		delete this.modData("Learnsets", "vaporeon").learnset.playrough;
		delete this.modData("Learnsets", "jolteon").learnset.playrough;
	},
};