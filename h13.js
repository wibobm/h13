/**
 * A Dice So Nice preset with the H13 badge on the highest face of each die (the 0 of the d10, the 00 of the d100).
 * Players pick it in 3D Dice Settings; nobody's dice are changed for them.
 */

const ART = 'modules/h13/assets/dsn/h13';
const PRESET = { id: 'h13', name: 'H13.Dice.Name', group: 'H13.Dice.Group' };

const upTo = (count, step = 1) => Array.from({ length: count }, (_, i) => `${(i + 1) * step}`);

// The numbered faces; the badge is each die's last, its highest. `art` names the image fitted to that face.
// Images must stay 256x256: Dice So Nice sizes the d4's corner labels by their pixel width.
const DICE = {
    d4: { numbers: upTo(3), art: 'd4' },
    d6: { numbers: upTo(5), art: 'd6' },
    d8: { numbers: upTo(7), art: 'd8' },
    d10: { numbers: upTo(9), art: 'd10' },
    d12: { numbers: upTo(11), art: 'd12' },
    d20: { numbers: upTo(19), art: 'd20' },
    d100: { numbers: upTo(9, 10), art: 'd10' },
};

function registerH13Dice(dice3d) {
    const name = game.i18n.localize(PRESET.name);
    const group = game.i18n.localize(PRESET.group);
    dice3d.addSystem({ id: PRESET.id, name, group }, 'default');
    for (const [type, { numbers, art }] of Object.entries(DICE)) {
        // Dice So Nice engraves the numbers itself; only the badge needs maps.
        const unmapped = numbers.map(() => '');
        dice3d.addDicePreset({
            type,
            system: PRESET.id,
            labels: [...numbers, `${ART}/h13-${art}.webp`],
            bumpMaps: [...unmapped, `${ART}/h13-bump-${art}.webp`],
            emissiveMaps: [...unmapped, `${ART}/h13-emissive-${art}.webp`],
        });
    }
}

Hooks.once('diceSoNiceReady', registerH13Dice);
