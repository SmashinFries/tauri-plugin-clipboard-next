export declare const COMMANDS: {
    START_WATCH: string;
    STOP_WATCH: string;
    HAS_TEXT: string;
    HAS_RTF: string;
    HAS_HTML: string;
    HAS_IMAGE: string;
    HAS_FILES: string;
    READ_TEXT: string;
    READ_RTF: string;
    READ_HTML: string;
    READ_IMAGE: string;
    READ_FILES: string;
    WRITE_TEXT: string;
    WRITE_RTF: string;
    WRITE_HTML: string;
    WRITE_IMAGE: string;
    WRITE_FILES: string;
    CLEAR: string;
    GET_FILE_PATH: string;
};
export declare const EVENTS: {
    CLIPBOARD_CHANGE: string;
};
export interface ReadImage {
    /**
     * @descCN 图像的路径
     * @descEN The path of the image
     */
    path: string;
    /**
     * @descCN 图像的宽度
     * @descEN The width of the image
     */
    width: number;
    /**
     * @descCN 图像的高度
     * @descEN The height of the image
     */
    height: number;
    /**
     * @descCN 图像的大小，以字节为单位
     * @descEN The size of the image in bytes
     */
    size: number;
}
export interface FileItem {
    /**
     * @descCN 文件的路径
     * @descEN The path of the file
     */
    path: string;
    /**
     * @descCN 文件的大小，以字节为单位
     * @descEN The size of the file in bytes
     */
    size: number;
    /**
     * @descCN 文件的 MIME 类型
     * @descEN The mime type of the file.
     */
    mime: string | "unknown";
}
export interface ReadFiles {
    /**
     * @descCN 文件的路径
     * @descEN The paths of the files
     */
    files: FileItem[];
    /**
     * @descCN 所有文件的大小，以字节为单位
     * @descEN The size of the files in bytes
     */
    size: number;
}
export type ClipboardContentFormat = "text" | "rtf" | "html" | "image" | "files";
type ClipboardContentValue<T extends ClipboardContentFormat> = T extends "image" ? ReadImage : T extends "files" ? ReadFiles : string;
export type ClipboardContent<T extends ClipboardContentFormat = ClipboardContentFormat> = {
    /**
     * @descCN 内容的格式
     * @descEN The format of the content
     */
    format: T;
    /**
     * @descCN 内容的值
     * @descEN The value of the content
     */
    value: ClipboardContentValue<T>;
};
export type ReadClipboard = Partial<{
    [K in ClipboardContentFormat]: ClipboardContent<K>;
}>;
export type ClipboardChangeCallback = (readClipboard: ReadClipboard) => void;
export interface ClipboardChangeOptions {
    /**
     * default value: `true`
     * @descCN 自动保存图片到`filePath`
     * @descEN auto save images to `filePath`
     */
    imageAutoSave?: boolean;
    /**
     * @descCN 保存文件和图片的可选路径，如果未提供则使用默认路径，使用`getFilePath()`获取默认路径位置
     * @descEN Optional path to save the file and image, if not provided, the default path will be used, use `getFilePath()` to get the default path
     */
    filePath?: string;
    /**
     * @descCN 读取剪贴板之前运行的钩子函数
     * @descEN A hook function that runs before reading the clipboard
     */
    before?: () => void;
}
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
export declare const startWatch: () => Promise<void>;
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
export declare const stopWatch: () => Promise<void>;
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
export declare const hasText: () => Promise<boolean>;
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
export declare const hasRtf: () => Promise<boolean>;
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
export declare const hasHtml: () => Promise<boolean>;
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
export declare const hasImage: () => Promise<boolean>;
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
export declare const hasFiles: () => Promise<boolean>;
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
export declare const readText: () => Promise<string>;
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
export declare const readRtf: () => Promise<string>;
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
export declare const readHtml: () => Promise<string>;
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
export declare const readImage: (savePath?: string) => Promise<ReadImage>;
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
export declare const readFiles: () => Promise<ReadFiles>;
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
export declare const writeText: (content: string) => Promise<void>;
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
export declare const writeRtf: (content: string) => Promise<void>;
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
export declare const writeHtml: (content: string) => Promise<void>;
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
export declare const writeImage: (imagePath: string) => Promise<void>;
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
export declare const writeFiles: (filesPath: string[]) => Promise<void>;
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
export declare const clear: () => Promise<void>;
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
export declare const getFilePath: () => Promise<string>;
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
export declare const readClipboard: (imageAutoSave?: boolean, filePath?: string) => Promise<Partial<{
    text: ClipboardContent<"text">;
    rtf: ClipboardContent<"rtf">;
    html: ClipboardContent<"html">;
    image: ClipboardContent<"image">;
    files: ClipboardContent<"files">;
}>>;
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
export declare const onClipboardChange: (cb: ClipboardChangeCallback, options?: ClipboardChangeOptions) => Promise<import("@tauri-apps/api/event").UnlistenFn>;
export {};
