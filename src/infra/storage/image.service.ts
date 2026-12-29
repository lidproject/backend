import { HttpException, HttpStatus, Injectable, Logger } from "@nestjs/common";
import convert from "heic-convert";
import sharp from "sharp";
import { StorageService } from "./storage.service";
import { BufferedFile } from "./types/file.type";

const SIZES = { large: 120, sm: 320, md: 800, lg: 1600 } as const;
const ALLOWED = /^image\/(jpeg|png|webp)$/;
const HEIC_MIME = /^image\/hei[cf]$/;
const HEIC_NAME = /\.hei[cf]$/i;

@Injectable()
export class ImageService {
	private readonly logger = new Logger(ImageService.name);

	constructor(private readonly storage: StorageService) {}

	async upload(bucket: string, file: BufferedFile) {
		const isHeic = HEIC_MIME.test(file.mimetype) || HEIC_NAME.test(file.originalname);

		if (!isHeic && !ALLOWED.test(file.mimetype))
			throw this.badRequest("Ошибка загрузки изображения");

		const variants = await this.toWebpVariants(file.buffer, isHeic).catch((e: unknown) => {
			this.logger.warn(`Image processing failed: ${String(e)}`);
			throw this.badRequest("Не удалось обработать изображение");
		});

		const id = crypto.randomUUID();

		const results = await Promise.allSettled(
			variants.map(([size, body]) =>
				this.storage.upload({ bucket, key: this.key(id, size) }, body, "image/webp")
			)
		);
		const failed = results.find(r => r.status === "rejected");

		if (failed) {
			await this.delete(bucket, id);
			throw failed.reason;
		}

		return id;
	}

	async delete(bucket: string, id: string) {
		const results = await Promise.allSettled(
			Object.keys(SIZES).map(size => this.storage.delete({ bucket, key: this.key(id, size) }))
		);

		for (const r of results) {
			if (r.status === "rejected")
				this.logger.warn(`Image delete failed: ${bucket}/${id}: ${r.reason}`);
		}
	}

	private key(id: string, size: string) {
		return `${id}-${size}.webp`;
	}

	private async toWebpVariants(buffer: Buffer, isHeic: boolean) {
		const source = isHeic
			? Buffer.from(await convert({ buffer, format: "JPEG", quality: 0.9 }))
			: buffer;

		return Promise.all(
			Object.entries(SIZES).map(async ([size, width]) => {
				const output = await sharp(source)
					.rotate()
					.resize({ width, withoutEnlargement: true })
					.webp({ quality: 82 })
					.toBuffer();

				return [size, output] as const;
			})
		);
	}

	private badRequest(title: string) {
		return new HttpException({ status: HttpStatus.BAD_REQUEST, title }, HttpStatus.BAD_REQUEST);
	}
}
