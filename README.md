# Brackets Working Files

### Adobe Brackets-Style Working Files for Phoenix Code

**Brackets Working Files** is a lightweight extension that improves file identification and navigation in the Phoenix Code Working Files sidebar.

When multiple open files share the same filename, the extension automatically displays their shortest distinguishing directory paths and uses color-coded directory labels to make files easier to identify.

Files with unique names remain clean and uncluttered.

---

## Features

- **Automatic Duplicate Detection** — Identifies open files with identical filenames.
- **Intelligent Path Shortening** — Displays only the directory information needed to distinguish files.
- **Color-Coded Directory Paths** — Uses eight distinguishable colors to help identify file locations.
- **Consistent Directory Colors** — Files from the same directory share the same color, even when their filenames differ.
- **Dynamic Updates** — Automatically updates directory labels when files are opened or closed.
- **Clean Working Files Panel** — Hides directory paths when filenames are unique.
- **Native Integration** — Preserves Phoenix Code's existing sidebar behavior and full-path tooltips.
- **Lightweight Implementation** — Uses a MutationObserver and scheduled DOM updates.

---

## How It Looks

### Example 1 — Files with Identical Names

Suppose the following files are open:

```text
project/branches/development/src/config.js
project/branches/release/src/config.js
project/branches/testing/src/config.js
shared/src/utils.js
```

The Working Files sidebar displays:

```text
config.js — development/src
config.js — release/src
config.js — testing/src
utils.js
```

Only the directory paths are color-coded.

For example:

| Filename | Directory Path | Directory Color |
|---|---|---|
| `config.js` | `development/src` | Blue |
| `config.js` | `release/src` | Orange |
| `config.js` | `testing/src` | Purple |
| `utils.js` | Hidden | None |

**The filename retains its normal Phoenix Code styling. Only the directory suffix receives a color.**

The colors above are illustrative. Actual color assignments depend on the currently open directories.

### Example 2 — Consistent Colors Across Different Filenames

Suppose two different filenames are duplicated across two directories:

```text
project/development/src/config.js
project/development/src/settings.js
project/release/src/config.js
project/release/src/settings.js
```

The sidebar displays:

```text
config.js   — development/src
settings.js — development/src

config.js   — release/src
settings.js — release/src
```

Both directory suffixes referencing `development/src` receive the same color.

Both directory suffixes referencing `release/src` receive another color.

This provides a consistent visual reference across different filenames.

### Example 3 — Automatic Updates

When two files share the same name:

```text
config.js — development/src
config.js — release/src
```

Both files display their distinguishing directory paths.

After closing one file:

```text
config.js
```

The directory suffix disappears automatically because the filename is now unique.

No manual refresh is required.

---

## Directory Color Palette

The extension uses eight distinguishable colors.

| Color | Hex Code |
|---|---|
| Blue | `#4A90E2` |
| Orange | `#E69F45` |
| Purple | `#A078D6` |
| Green | `#4CAF70` |
| Rose | `#D87591` |
| Cyan | `#35A8C4` |
| Gold | `#B69B38` |
| Slate | `#8896B3` |

### Color Assignment

- Files from the same directory receive the same directory-label color.
- Up to eight distinct directories can receive different colors.
- Colors may repeat when more than eight directories are represented.
- Color assignments may change as files are opened or closed.
- Colors are visual aids and are not permanently associated with directories.
- Unique filenames do not receive additional directory labels or colors.

Directory colors apply only to the displayed directory suffixes.

---

## Installation

### Manual Installation

#### Step 1 — Download

Download the extension source code from this repository.

Select:

**Code → Download ZIP**

Extract the downloaded archive.

#### Step 2 — Prepare the Extension Folder

Rename the extracted directory to:

```text
brackets-working-files
```

#### Step 3 — Install

On macOS, open Finder and press:

**Command + Shift + G**

Navigate to:

```text
~/Library/Application Support/io.phcode/assets/extensions/user/
```

Copy the `brackets-working-files` folder into this directory.

The resulting structure should be:

```text
user/
└── brackets-working-files/
    ├── main.js
    ├── styles.css
    ├── package.json
    ├── LICENSE
    └── jsconfig.json
```

Avoid creating an additional nested `brackets-working-files` directory.

#### Step 4 — Restart Phoenix Code

Completely quit Phoenix Code and launch it again.

The extension loads automatically.

No additional configuration is required.

### Development Installation

For development or testing:

1. Open Phoenix Code.
2. Select **Debug → Load Project As Extension**.
3. Select the `brackets-working-files` source directory.

The extension will load for development testing.

To avoid loading duplicate extension instances, do not simultaneously load the same extension through both the permanent installation directory and the development loader.

---

## Compatibility

| Component | Details |
|---|---|
| Application | Phoenix Code |
| Extension Version | 1.0.0 |
| Tested Phoenix Code Version | 5.5.11 |
| Tested Operating System | macOS |
| License | MIT |

Compatibility with other Phoenix Code versions and operating systems has not yet been verified.

---

## Technical Overview

Brackets Working Files integrates with the existing Phoenix Code Working Files sidebar.

The extension uses:

- JavaScript
- DOM manipulation
- MutationObserver
- requestAnimationFrame
- Directory-path comparison
- Dynamic directory-color assignment

### Processing Logic

1. Detect currently displayed files in the Working Files sidebar.
2. Read each file's filename and full path.
3. Group files by identical filenames.
4. Identify filenames appearing more than once.
5. Calculate the shortest distinguishing directory paths.
6. Assign colors to the represented directories.
7. Update the directory labels without modifying the underlying files.
8. Automatically refresh the display when the Working Files list changes.

### Performance

The extension minimizes unnecessary DOM modifications by:

- Scheduling updates through `requestAnimationFrame`.
- Avoiding duplicate scheduled updates.
- Updating directory labels only when their text changes.
- Avoiding redundant CSS class assignments.
- Avoiding unnecessary color assignments.
- Updating only the existing Working Files sidebar elements.

The extension does not modify file contents, filenames, or directory structures.

---

## Limitations

- Directory colors are visual identifiers, not permanent directory associations.
- Colors may be reused when more than eight directories are represented.
- The extension relies on the current Phoenix Code Working Files sidebar structure.
- Future Phoenix Code interface changes may require compatibility updates.

---

## License

This project is distributed under the **MIT License**.

See [LICENSE](LICENSE) for details.

---

## Author

**Dr. Daher**

---

## Version History

### v1.0.0 — Initial Public Release

- Adobe Brackets-style Working Files display.
- Automatic duplicate filename detection.
- Shortest distinguishing directory paths.
- Eight-color directory identification.
- Consistent colors for files from the same directory.
- Automatic updates when files are opened or closed.
- Performance-optimized DOM updates.
- Automatic loading through the Phoenix Code user extensions directory.

---

**Brackets Working Files — A clearer way to navigate files in Phoenix Code.**
