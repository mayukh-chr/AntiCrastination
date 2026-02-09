# Firefox Tab Lock Extension

This Firefox extension allows users to "lock" a tab, preventing the creation of new tabs while still allowing navigation within the locked tab. 

## Features

- Select a tab to lock.
- Prevents the creation of new tabs in the same window or new windows.
- Allows browsing to new links within the locked tab, but prevents opening links in new tabs.

## Installation

1. Download or clone the repository.
2. Open Firefox and navigate to `about:debugging`.
3. Click on "This Firefox" in the sidebar.
4. Click on "Load Temporary Add-on".
5. Select the `manifest.json` file from the downloaded repository.

## Usage

1. Open a tab that you want to lock.
2. Use the extension's interface to lock the selected tab.
3. Attempting to open new tabs will be blocked.
4. You can still navigate to new links within the locked tab.

## Development

To modify or enhance the extension, you can edit the following files:

- `manifest.json`: Update the extension's metadata and permissions.
- `background.js`: Modify the background script to change how tab locking works.
- `content.js`: Change the behavior of how links are handled in the locked tab.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.