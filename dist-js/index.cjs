'use strict';

var core = require('@tauri-apps/api/core');
var event = require('@tauri-apps/api/event');

const buildCmd = (cmd) => `plugin:clipboard-next|${cmd}`;
const buildEventUrl = (event) => `plugin:clipboard-next://${event}`;
const COMMANDS = {
    START_WATCH: buildCmd("start_watch"),
    STOP_WATCH: buildCmd("stop_watch"),
    HAS_TEXT: buildCmd("has_text"),
    HAS_RTF: buildCmd("has_rtf"),
    HAS_HTML: buildCmd("has_html"),
    HAS_IMAGE: buildCmd("has_image"),
    HAS_FILES: buildCmd("has_files"),
    READ_TEXT: buildCmd("read_text"),
    READ_RTF: buildCmd("read_rtf"),
    READ_HTML: buildCmd("read_html"),
    READ_IMAGE: buildCmd("read_image"),
    READ_FILES: buildCmd("read_files"),
    WRITE_TEXT: buildCmd("write_text"),
    WRITE_RTF: buildCmd("write_rtf"),
    WRITE_HTML: buildCmd("write_html"),
    WRITE_IMAGE: buildCmd("write_image"),
    WRITE_FILES: buildCmd("write_files"),
    CLEAR: buildCmd("clear"),
    GET_FILE_PATH: buildCmd("get_file_path")
};
const EVENTS = {
    CLIPBOARD_CHANGE: buildEventUrl("clipboard_change"),
};
/**
 * Start listening for clipboard changes
 *
 * @example
 * ```
 * import { startWatch } from 'tauri-plugin-clipboard-next-api';
 *
 * await startWatch();
 * ```
 */
const startWatch = () => {
    return core.invoke(COMMANDS.START_WATCH);
};
/**
 * Stop listening for clipboard changes
 *
 * @example
 * ```
 * import { stopWatch } from 'tauri-plugin-clipboard-next-api';
 *
 * await stopWatch();
 * ```
 */
const stopWatch = () => {
    return core.invoke(COMMANDS.STOP_WATCH);
};
/**
 * Check if the clipboard contains plain text
 *
 * @example
 * ```
 * import { hasText } from 'tauri-plugin-clipboard-next-api';
 *
 * const has = await hasText();
 * ```
 */
const hasText = () => {
    return core.invoke(COMMANDS.HAS_TEXT);
};
/**
 * Check if the clipboard contains rich text
 *
 * @example
 * ```
 * import { hasRtf } from 'tauri-plugin-clipboard-next-api';
 *
 * const has = await hasRtf();
 * ```
 */
const hasRtf = () => {
    return core.invoke(COMMANDS.HAS_RTF);
};
/**
 * Check if the clipboard contains html
 *
 * @example
 * ```
 * import { hasHtml } from 'tauri-plugin-clipboard-next-api';
 *
 * const has = await hasHtml();
 * ```
 */
const hasHtml = () => {
    return core.invoke(COMMANDS.HAS_HTML);
};
/**
 * Check if the clipboard contains an image
 *
 * @example
 * ```
 * import { hasImage } from 'tauri-plugin-clipboard-next-api';
 *
 * const has = await hasImage();
 * ```
 */
const hasImage = () => {
    return core.invoke(COMMANDS.HAS_IMAGE);
};
/**
 * Check if the clipboard contains files
 *
 * @example
 * ```
 * import { hasFiles } from 'tauri-plugin-clipboard-next-api';
 *
 * const has = await hasFiles();
 * ```
 */
const hasFiles = () => {
    return core.invoke(COMMANDS.HAS_FILES);
};
/**
 * Read plain text from the clipboard
 *
 * @example
 * ```
 * import { readText } from 'tauri-plugin-clipboard-next-api';
 *
 * const text = await readText();
 * ```
 */
const readText = () => {
    return core.invoke(COMMANDS.READ_TEXT);
};
/**
 * Read rich text from the clipboard
 *
 * @example
 * ```
 * import { readRtf } from 'tauri-plugin-clipboard-next-api';
 *
 * const rtf = await readRtf();
 * ```
 */
const readRtf = () => {
    return core.invoke(COMMANDS.READ_RTF);
};
/**
 * Read html from the clipboard
 *
 * @example
 * ```
 * import { readHtml } from 'tauri-plugin-clipboard-next-api';
 *
 * const html = await readHtml();
 * ```
 */
const readHtml = () => {
    return core.invoke(COMMANDS.READ_HTML);
};
/**
 * Read image from the clipboard
 *
 * @param savePath - Optional path to save the image file
 *
 * @example
 * ```
 * import { readImage } from 'tauri-plugin-clipboard-next-api';
 *
 * const image = await readImage('/path/to/save');
 * ```
 */
const readImage = (savePath) => {
    return core.invoke(COMMANDS.READ_IMAGE, { savePath });
};
/**
 * Read file paths from the clipboard
 *
 * @example
 * ```
 * import { readFiles } from 'tauri-plugin-clipboard-next-api';
 *
 * const files = await readFiles();
 * ```
 */
const readFiles = () => {
    return core.invoke(COMMANDS.READ_FILES);
};
/**
 * Write plain text to the clipboard
 *
 * @param content - The text content to write
 *
 * @example
 * ```
 * import { writeText } from 'tauri-plugin-clipboard-next-api';
 *
 * await writeText('Hello, World!');
 * ```
 */
const writeText = (content) => {
    return core.invoke(COMMANDS.WRITE_TEXT, { content });
};
/**
 * Write rich text to the clipboard
 *
 * @param content - The RTF content to write
 *
 * @example
 * ```
 * import { writeRtf } from 'tauri-plugin-clipboard-next-api';
 *
 * await writeRtf("\x1b[1m\x1b[4m\x1b[31mHello, World!\x1b[0m");
 * ```
 */
const writeRtf = (content) => {
    return core.invoke(COMMANDS.WRITE_RTF, { content });
};
/**
 * Write html content to the clipboard
 *
 * @param content - The HTML content to write
 *
 * @example
 * ```
 * import { writeHtml } from 'tauri-plugin-clipboard-next-api';
 *
 * await writeHtml('<p>Hello</p>');
 * ```
 */
const writeHtml = (content) => {
    return core.invoke(COMMANDS.WRITE_HTML, { content });
};
/**
 * Write an image to the clipboard from a file path
 *
 * @param imagePath - Path to the image file
 *
 * @example
 * ```
 * import { writeImage } from 'tauri-plugin-clipboard-next-api';
 *
 * await writeImage('/path/to/image.png');
 * ```
 */
const writeImage = (imagePath) => {
    return core.invoke(COMMANDS.WRITE_IMAGE, { imagePath });
};
/**
 * Write file paths to the clipboard
 *
 * @param filesPath - Array of file paths to write
 *
 * @example
 * ```
 * import { writeFiles } from 'tauri-plugin-clipboard-next-api';
 *
 * await writeFiles(['/path/to/file1.txt', '/path/to/file2.txt']);
 * ```
 */
const writeFiles = (filesPath) => {
    return core.invoke(COMMANDS.WRITE_FILES, { filesPath });
};
/**
 * Clear the clipboard contents
 *
 * @example
 * ```
 * import { clear } from 'tauri-plugin-clipboard-next-api';
 *
 * await clear();
 * ```
 */
const clear = () => {
    return core.invoke(COMMANDS.CLEAR);
};
/**
 * Get the file path for clipboard operations
 *
 * @example
 * ```
 * import { getFilePath } from 'tauri-plugin-clipboard-next-api';
 *
 * const path = await getFilePath();
 * ```
 */
const getFilePath = () => {
    return core.invoke(COMMANDS.GET_FILE_PATH);
};
/**
 * Read all available content from the clipboard
 *
 * @returns An object containing all available clipboard formats and their content
 *
 * @example
 * ```
 * import { readClipboard } from 'tauri-plugin-clipboard-next-api';
 *
 * const clipboard = await readClipboard();
 * if (clipboard.text) {
 *   console.log(clipboard.text.value);
 * }
 * ```
 */
const readClipboard = async (imageAutoSave, filePath) => {
    const readClipboard = {};
    if (await hasText()) {
        const content = await readText();
        readClipboard.text = {
            format: "text",
            value: content
        };
    }
    if (await hasRtf()) {
        const content = await readRtf();
        readClipboard.rtf = {
            format: "rtf",
            value: content
        };
    }
    if (await hasHtml()) {
        const content = await readHtml();
        readClipboard.html = {
            format: "html",
            value: content
        };
    }
    if (imageAutoSave && await hasImage()) {
        const content = await readImage(filePath);
        readClipboard.image = {
            format: "image",
            value: content
        };
    }
    if (await hasFiles()) {
        const content = await readFiles();
        readClipboard.files = {
            format: "files",
            value: content
        };
    }
    return readClipboard;
};
/**
 * Listen for clipboard changes
 *
 * @param cb - Callback function to be called when clipboard changes
 * @param options - Optional configuration for the listener
 *
 * @example
 * ```
 * import { startWatch, onClipboardChange } from 'tauri-plugin-clipboard-next-api';
 *
 * await startWatch();
 *
 * const unlisten = await onClipboardChange((clipboard) => {
 *   console.log('Clipboard changed:', clipboard);
 * });
 *
 * // Later, to stop listening
 * unlisten();
 * ```
 */
const onClipboardChange = (cb, options) => {
    const { before, imageAutoSave = true, filePath } = options || {};
    return event.listen(EVENTS.CLIPBOARD_CHANGE, async () => {
        before?.();
        const read = await readClipboard(imageAutoSave, filePath);
        cb(read);
    });
};

exports.COMMANDS = COMMANDS;
exports.EVENTS = EVENTS;
exports.clear = clear;
exports.getFilePath = getFilePath;
exports.hasFiles = hasFiles;
exports.hasHtml = hasHtml;
exports.hasImage = hasImage;
exports.hasRtf = hasRtf;
exports.hasText = hasText;
exports.onClipboardChange = onClipboardChange;
exports.readClipboard = readClipboard;
exports.readFiles = readFiles;
exports.readHtml = readHtml;
exports.readImage = readImage;
exports.readRtf = readRtf;
exports.readText = readText;
exports.startWatch = startWatch;
exports.stopWatch = stopWatch;
exports.writeFiles = writeFiles;
exports.writeHtml = writeHtml;
exports.writeImage = writeImage;
exports.writeRtf = writeRtf;
exports.writeText = writeText;
