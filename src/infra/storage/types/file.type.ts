export interface BufferedFile {
	fieldname: string;
	originalname: string;
	encoding: string;
	mimetype: AppMimeType;
	size: number;
	buffer: Buffer;
}

export interface StoredFile extends HasFile, StoredFileMetadata {}

export interface HasFile {
	file: Buffer | string;
}
export interface StoredFileMetadata {
	id: string;
	name: string;
	encoding: string;
	mimetype: AppMimeType;
	size: number;
	updatedAt: Date;
	fileSrc?: string;
}

export type AppMimeType = "image/png" | "image/jpeg" | "image/webp" | "image/heic" | "image/heif";

export type FileFormat = "png" | "jpeg" | "webp" | "svg" | "pdf" | "docs";
