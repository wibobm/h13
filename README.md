# H13 Dice

A [Dice So Nice!](https://foundryvtt.com/packages/dice-so-nice) preset for Foundry VTT that puts the H13 badge on the
highest face of the d4, d6, d8, d10, d12, d20 and d100 (the 0 of the d10, the 00 of the d100).

![The H13 badge](assets/dsn/h13/h13-d6.webp)

## Requirements

- Foundry VTT 14
- Dice So Nice!

## Install

1. In Foundry's setup screen, open **Add-on Modules** and click **Install Module**.
2. Paste this into **Manifest URL** and click **Install**:

   ```
   https://github.com/wibobm/h13/releases/latest/download/module.json
   ```

3. Open your world, go to **Manage Modules**, and enable **H13 Dice** and **Dice So Nice!**.

To install by hand, unzip `h13.zip` from the [latest release](https://github.com/wibobm/h13/releases/latest) into
`Data/modules/h13` in your Foundry user data folder, then restart Foundry.

## Use

Each player picks the dice for themselves: open Dice So Nice's **3D Dice Settings** and choose **H13** as the dice preset.
Nobody's dice change until they do.

## Release

Push a version tag. The GitHub Action sets the version in `module.json` from the tag and publishes the release:

```
git tag v1.0.0
git push origin v1.0.0
```

## License

[MIT](LICENSE)
