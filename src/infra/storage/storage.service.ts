import {
	DeleteObjectCommand,
	GetObjectCommand,
	PutObjectCommand,
	S3Client
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { Readable } from "stream";
import { ObjectRef } from "./types/storage.type";

@Injectable()
export class StorageService {
	private readonly logger = new Logger(StorageService.name);

	private client: S3Client;

	constructor(private readonly cs: ConfigService) {
		const region = this.cs.getOrThrow<string>("S3_REGION");

		if (!region) {
			this.logger.error("S3_REGION not found in environment variables");
			throw new Error("S3_REGION not found in environment variables");
		}

		this.client = new S3Client({
			region,
			endpoint: this.cs.getOrThrow<string>("S3_ENDPOINT"),
			credentials: {
				accessKeyId: this.cs.getOrThrow<string>("S3_ACCESS_KEY"),
				secretAccessKey: this.cs.getOrThrow<string>("S3_SECRET_KEY")
			},
			forcePathStyle: cs.get("S3_FORCE_PATH_STYLE") === "true"
		});
	}

	async upload({ bucket, key }: ObjectRef, body: Buffer, ct: string) {
		await this.client.send(
			new PutObjectCommand({
				Bucket: bucket,
				Key: key,
				Body: body,
				ContentType: ct
			})
		);
	}

	async delete({ bucket, key }: ObjectRef) {
		await this.client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
	}

	async getStream({ bucket, key }: ObjectRef): Promise<Readable> {
		const { Body } = await this.client.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
		return Body as Readable;
	}

	getTemporaryUrl({ bucket, key }: ObjectRef): Promise<string> {
		return getSignedUrl(this.client, new GetObjectCommand({ Bucket: bucket, Key: key }), {
			expiresIn: 600
		});
	}

	getPublicUrl(url: string, key: string): string {
		return `${url}/${key}`;
	}
}
