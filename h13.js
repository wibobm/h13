/**
 * A Dice So Nice preset with the H13 badge on the highest face of each die (the 0 of the d10, the 00 of the d100).
 * Players pick it in 3D Dice Settings; nobody's dice are changed for them. The first
 * time a player picks it, it fills in the H13 colors.
 */

const ART = 'modules/h13/assets/dsn/h13';
const PRESET = { id: 'h13', name: 'H13.Dice.Name', group: 'H13.Dice.Group' };

// Keyed by the color fields of Dice So Nice's settings form (its partial-appearance.hbs).
const COLORS = {
    labelColor: '#FFFFFF',
    diceColor: '#000000',
    outlineColor: '#2896cc',
    edgeColor: '#000000',
};

/** The Dice So Nice theme under which a player's own colors apply. */
const CUSTOM_THEME = 'custom';

/** Hidden setting: whether this user has been given the H13 colors, which happens once. */
const COLORS_GIVEN = 'colorsGiven';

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

function registerSettings() {
    game.settings.register(PRESET.id, COLORS_GIVEN, {
        name: 'H13 colors given', // hidden, so not translated
        scope: 'user',
        config: false,
        type: Boolean,
        default: false,
    });
}

function fillColors(tab) {
    tab.querySelector('[data-colorset]').value = CUSTOM_THEME;
    for (const [field, color] of Object.entries(COLORS)) {
        tab.querySelector(`[data-${field}]`).value = color;
        tab.querySelector(`[data-${field}Selector]`).value = color;
    }
}

/** Fills in the H13 colors the first time H13 is picked. It counts as given on Save, so a canceled window does not. */
function giveColorsOnce(element) {
    let filled = false;

    // Capture runs before Dice So Nice's own listener, which then previews and unlocks these colors.
    element.addEventListener('change', ({ target }) => {
        const picked = target.matches('[data-system]') && target.value === PRESET.id;
        if (!picked || filled || game.settings.get(PRESET.id, COLORS_GIVEN)) {
            return;
        }
        fillColors(target.closest('.tabAppearance'));
        filled = true;
    }, { capture: true });

    element.addEventListener('submit', () => {
        if (filled) {
            game.settings.set(PRESET.id, COLORS_GIVEN, true)
                .catch((e) => console.error('h13: the colors could not be marked as given', e));
        }
    });
}

const watched = new WeakSet();

/** The settings window can render again on the same element, which keeps its listeners. */
function hookRenderDiceConfig(app, element) {
    if (watched.has(element)) {
        return;
    }
    watched.add(element);
    giveColorsOnce(element);
}

Hooks.once('init', registerSettings);
Hooks.once('diceSoNiceReady', registerH13Dice);
Hooks.on('renderDiceConfig', hookRenderDiceConfig);
