import test from 'node:test';
import assert from 'node:assert/strict';

import { createMonitorService } from './monitorService.js';

test('createMonitorService stores and lists monitors', () => {
  const service = createMonitorService();
  const monitor = service.createMonitor({ userId: 1, city: 'Warszawa', specialty: 'Dermatologist' });

  assert.equal(monitor.status, 'active');
  assert.equal(service.listMonitors(1).length, 1);
  assert.equal(service.listMonitors(2).length, 0);
});
