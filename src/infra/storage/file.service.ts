import { HttpException, HttpStatus, Injectable, Logger } from "@nestjs/common";
import type { Response } from "express";
import { pipeline } from "node:stream/promises";
import { MIME } from "./constant/mime.constant";
import { StorageService } from "./storage.service";
import { FileFormat } from "./types/file.type";
import { ObjectRef } from "./types/storage.type";

@Injectable()
export class FileService {
	private readonly logger = new Logger(FileService.name);

	constructor(private readonly storage: StorageService) {}

	async uploadDocument(ref: ObjectRef, body: Buffer, mimetype: string) {
		try {
			await this.storage.upload(ref, body, mimetype);
		} catch (e) {
			this.logger.error(`Upload failed: ${ref.bucket}/${ref.key}: ${String(e)}`);
			throw this.error(
				HttpStatus.INTERNAL_SERVER_ERROR,
				"Не удалось загрузить файл",
				"Хранилище недоступно"
			);
		}

		return `${ref.bucket}/${ref.key}`;
	}

	contentDisposition = (fileName: string, disposition: "attachment" | "inline") =>
		`${disposition}; filename*=UTF-8''${encodeURIComponent(fileName)}`;

	async download(
		ref: ObjectRef,
		file: { name: string; format: FileFormat },
		res: Response,
		disposition: "attachment" | "inline" = "attachment"
	) {
		const stream = await this.getStream(ref);

		res.set({
			"Content-Type": MIME[file.format.toLowerCase()] ?? "application/octet-stream",
			"Content-Disposition": this.contentDisposition(`${file.name}.${file.format}`, disposition)
		});

		try {
			await pipeline(stream, res);
		} catch (e) {
			if ((e as NodeJS.ErrnoException).code === "ERR_STREAM_PREMATURE_CLOSE") return;

			this.logger.error(`Download failed: ${ref.bucket}/${ref.key}: ${String(e)}`);

			if (res.headersSent) {
				res.destroy();
				return;
			}

			res.removeHeader("Content-Disposition");
			res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
				title: "Ошибка при отправке файла",
				detail: "Не удалось передать документ"
			});
		}
	}

	private async getStream(ref: ObjectRef) {
		try {
			return await this.storage.getStream(ref);
		} catch (e) {
			if ((e as Error).name === "NoSuchKey") {
				throw this.error(
					HttpStatus.NOT_FOUND,
					"Файл не найден",
					"Документ отсутствует в хранилище"
				);
			}

			this.logger.error(`Get object failed: ${ref.bucket}/${ref.key}: ${String(e)}`);
			throw this.error(
				HttpStatus.INTERNAL_SERVER_ERROR,
				"Не удалось получить файл",
				"Хранилище недоступно"
			);
		}
	}

	private error(status: HttpStatus, title: string, detail: string) {
		return new HttpException({ status, title, detail }, status);
	}
}
