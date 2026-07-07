export type MonitorStatus = 'active' | 'paused' | 'removed';

export interface Monitor {
  id: string;
  userId: number;
  city: string;
  specialty: string;
  status: MonitorStatus;
  createdAt: string;
}

interface CreateMonitorInput {
  userId: number;
  city: string;
  specialty: string;
}

export function createMonitorService() {
  const monitors = new Map<string, Monitor>();

  return {
    createMonitor(input: CreateMonitorInput) {
      const monitor: Monitor = {
        id: `monitor-${Date.now()}`,
        userId: input.userId,
        city: input.city,
        specialty: input.specialty,
        status: 'active',
        createdAt: new Date().toISOString()
      };

      monitors.set(monitor.id, monitor);
      return monitor;
    },

    listMonitors(userId: number) {
      return Array.from(monitors.values()).filter((monitor) => monitor.userId === userId);
    },

    deleteMonitor(userId: number, id: string) {
      const monitor = monitors.get(id);
      if (!monitor || monitor.userId !== userId) {
        return false;
      }

      monitor.status = 'removed';
      monitors.delete(id);
      return true;
    }
  };
}
