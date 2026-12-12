[Français](../FR/GUIDE_INSTALLATION.md) | **English** | [日本語](../JP/INSTALL_GUIDE_JP.md) · [Back to the README](../../README_EN.md)

# Dragon Quest IX Extended v1.0.1 installation guide

## What you need

- Your **original, unmodified** Dragon Quest IX ROM: USA, Europe or Japan (or your **Extended v1.0** ROM to update
  it: the installer selects "Update" automatically; your v1.0 save stays valid)
  ([exact list](../../README_EN.md#2-which-rom-do-i-need)).
- One of the three installers ([README, part 1](../../README_EN.md#1-download-and-install)).
- An emulator or a console to play.

## Creating the ROM

**On a Windows PC:** open `DQ9 Extended Patcher.exe`, choose your ROM, type your save name if you want, choose the
folder, then click **Convert**.

**On any computer:** open the [online installer](https://damien080505.github.io/DQ9-Extended/), choose your ROM, then
click **Convert**. The ROM downloads.

**Low-memory mode** ([direct link](https://damien080505.github.io/DQ9-Extended/faible-memoire.html), or the link at the bottom of the online installer page):
- recommended for devices with little memory (RAM), such as a phone or a tablet;
- the conversion can take much longer (several minutes);
- you need about **600 MB of temporary storage space**, freed after the download;
- on **Android and iOS**, it is still **experimental**: it has not been tested on these devices yet;
- it gives exactly the same ROM as the standard mode, checked the same way.

**With an xdelta tool:** apply your region's patch to your original ROM, then compare the result's checksum with
[CHECKSUMS.txt](../../CHECKSUMS.txt).

## Playing

| Device | What to do |
|---|---|
| DeSmuME (PC) | **File > Open ROM**, then choose the new ROM. |
| melonDS (PC) | **System > Open ROM**, then choose the new ROM. |
| DraStic (Android) | Copy the ROM to your phone, then pick it in the game list. |
| Delta (iPhone, iPad) | Copy the ROM to your iPhone, then add it in Delta with the **+** button. |
| DSi or 3DS with TWiLight Menu++ | Copy the ROM to your games folder, set the game to **forced DSi mode** (below), then start it. |
| DS and DS Lite | Not compatible yet. |

### Forced DSi mode (DSi, 3DS)

Required with TWiLight Menu++. Without this setting, the menu (X button) can freeze, or a "Heap Allocation Error"
screen can appear: Extended needs more memory than the original game.

1. In TWiLight Menu++, select the game **without starting it**, then press **Y**: the game settings open.
2. Choose the **Run in** setting and set it to **DSi mode (Forced)**.
3. Leave the settings, then start the game. The setting is kept for this game.

Tested on DSi XL with TWiLight Menu++ v27.23.0 and nds-bootstrap v2.15.0. On 3DS: still to confirm.

**Game language:** the game uses the console's language. In DeSmuME: **Config > Firmware Settings > Language**, then
restart the game. The USA ROM has English, French and Spanish. The European ROM adds German and Italian. The Japanese
ROM is in Japanese.

## Keeping your save

Your emulator finds your game by the file **name**: the save must have the same name as the ROM.
That's what the installers' "save file name" field is for.

1. **First, make a copy of your save** in another folder.
2. Look at your save's name, without the extension. Example: `Damso.sav` → `Damso`.
3. Type this name in the installer. The new ROM will be named `Damso.nds`.
4. Place the ROM as shown below, then start it.

| Device | Where the save is (default setting) |
|---|---|
| DeSmuME | DeSmuME's `Battery` folder, file `Name.dsv` |
| melonDS | next to the ROM, file `Name.sav` |
| DraStic | `DraStic/backup` folder, file `Name.dsv` |
| TWiLight Menu++ | `saves` folder next to the ROM, file `Name.sav` |

Example with melonDS: `Damso.sav` is in `Games/`. Create `Damso.nds` in `Games/`. Open `Damso.nds`: your game is there.

### Delta (iPhone, iPad)

Delta gives its files names made of numbers and letters. So the name you type in the installer is not used: your
save must take the name of the one Delta creates.

1. Make a copy of your save.
2. Start the game once in Delta, then quit it: Delta creates its own save.
3. In the **Files** app, open Delta's folder and find this save. Copy its name.
4. Delete this save.
5. Put your save in the same folder, then rename it exactly like the one you deleted.
6. Start the game again in Delta: your game is there.

**What changes in your game:** your Luminary characters become Heroes. Your items, equipment, maps, quests and levels
are kept.

**Warning:** a save played in Extended is not meant to go back to the original game. Keep your copy.

## Troubleshooting

| Message or problem | Solution |
|---|---|
| "not the expected original ROM" | Your ROM is modified, already patched or different. Use the original ROM from the list. |
| "already Dragon Quest IX Extended v1.0.1" | Your ROM is already up to date: there is nothing to do. |
| "already exists" | The installer never replaces a file. Choose another name or delete the old file yourself. |
| "Not enough memory" | Close other programs or tabs, then try again. On a phone, use a computer. |
| Windows blocks the program | **More info**, then **Run anyway**. Or use the online installer. |
| The game doesn't load | Check that the ROM and the save have exactly the same name, in the right place. |

Still stuck? Open a ticket on the [Issues](https://github.com/damien080505/DQ9-Extended/issues/new/choose) page.
