import { Module } from "@nestjs/common";
import { FileService } from "./file.service";
import { ImageService } from "./image.service";
import { StorageService } from "./storage.service";

@Module({
	providers: [StorageService, ImageService, FileService],
	exports: [StorageService, ImageService, FileService]
})
export class StorageModule {}
