export const Abilities: import('../../../sim/dex-abilities').ModdedAbilityDataTable = {
	afterburner: {
	inherit: true,
	onBasePower(basePower, source, target, move) {
			if (
				move.category !== "Status" &&
				!source.isGrounded() &&
				target.isGrounded() &&
				source.hasType(move.type)) {
				this.debug("Afterburner boost");
				return this.chainModify([5325, 4096]);
			}
		},
	},
	monarchspole:{
		inherit: true,
	onModifyMove(move) {
		delete move.flags["contact"];
		},
	},
	flashfire: {
		inherit: true,
		onEnd(pokemon) {
			pokemon.removeVolatile("flashfire");
		},
		condition: {
			noCopy: true, // doesn't get copied by Baton Pass
			onStart(target) {
				this.add("-start", target, "ability: Flash Fire");
			},
			onModifyAtkPriority: 5,
			onModifyAtk(atk, attacker, defender, move) {
				if (move.type === "Fire" && attacker.hasAbility("flashfire")) {
					this.debug("Flash Fire boost");
					return this.chainModify(1.5);
				}
			},
			onModifySpAPriority: 5,
			onModifySpA(atk, attacker, defender, move) {
				if (move.type === "Fire" && attacker.hasAbility("flashfire")) {
					this.debug("Flash Fire boost");
					return this.chainModify(1.5);
				}
			},
			onEnd(target) {
				this.add("-end", target, "ability: Flash Fire", "[silent]");
			},
		},
	},
	toxicboost: {
		inherit: true,
		onBasePower(basePower, attacker, defender, move) {
			if (
				(attacker.status === "psn" ||
					attacker.status === "tox") &&
				move.category === "Physical"
			) {
				return this.chainModify(1.5);
			}
		},
	},	
	stalwart: {
		inherit: true,
		onModifyMove(move) {
			// most of the implementation is in Battle#getTarget
			move.tracksTarget = move.target !== "scripted";
		},
	}
};