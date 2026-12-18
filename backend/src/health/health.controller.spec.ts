import { HealthController } from './health.controller.js';
import { HealthService } from './health.service.js';

describe('HealthController', () => {
  it('returns the API health status', () => {
    const healthController = new HealthController(new HealthService());

    expect(healthController.check()).toEqual({ status: 'ok' });
  });
});
