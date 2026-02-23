export interface HealthStatus {
	status: 'OK';
	uptime: number;
	timestamp: string;
	version: string;
}

export const getHealthStatus = (): HealthStatus => ({
	status: 'OK',
	uptime: process.uptime(),
	timestamp: new Date().toISOString(),
	version: '1.0.0',
});
