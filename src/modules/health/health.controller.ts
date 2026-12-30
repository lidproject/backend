import { Controller, Get, HttpStatus } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags("Здововье апки")
@Controller()
export class HealthController {
	@Get("health")
	@ApiOperation({ summary: "Жизнь апишки" })
	@ApiResponse({
		status: HttpStatus.OK,
		description: "success"
	})
	@ApiResponse({
		status: HttpStatus.SERVICE_UNAVAILABLE,
		description: "Network error"
	})
	health() {
		return { success: true };
	}
}
