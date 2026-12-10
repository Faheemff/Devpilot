import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";

@ApiTags("health")
@Controller("health")
export class HealthController {
  @Get()
  @ApiOperation({ summary: "Check API process health" })
  getHealth() {
    return {
      status: "ok" as const,
      service: "api" as const,
      timestamp: new Date().toISOString(),
    };
  }
}
