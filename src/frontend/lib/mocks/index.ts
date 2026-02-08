import type { CreateLinkRequestDTO, LinkResponseDTO, TransformerLink, ConflictCheckResult } from '@/lib/types';

export type MockTransformerStatus = 'critical' | 'severe' | 'adequate';

type MockDb = {
  links: TransformerLink[];
  sensors: Array<{ id: string; lastReading: number; lastUpdate: number }>; // lastUpdate = unix seconds
  alerts: Array<{ id: string; temperature: number; sample_time: number; created_at: number }>;
  histogram: Array<{ id: string; warning_points: number }>;
};

function getNowSeconds(): number {
  return Math.floor(Date.now() / 1000);
}

function ensureMockDb(): MockDb {
  const globalAny = globalThis as unknown as { __TERMO_SENSE_MOCK_DB__?: MockDb };
  if (globalAny.__TERMO_SENSE_MOCK_DB__) return globalAny.__TERMO_SENSE_MOCK_DB__;

  const now = getNowSeconds();

  // IDs simulados (dispositivos IoT)
  const baseSensors = [
    { id: 'TRNF-001', lastReading: 72.4, lastUpdate: now - 60 * 7 },
    { id: 'TRNF-002', lastReading: 58.2, lastUpdate: now - 60 * 12 },
    { id: 'TRNF-003', lastReading: 44.9, lastUpdate: now - 60 * 4 },
    { id: 'TRNF-004', lastReading: 35.1, lastUpdate: now - 60 * 18 },
    { id: 'TRNF-005', lastReading: 66.7, lastUpdate: now - 60 * 2 },
    { id: 'TRNF-006', lastReading: 41.3, lastUpdate: now - 60 * 33 },
    { id: 'TRNF-007', lastReading: 52.8, lastUpdate: now - 60 * 25 },
    { id: 'TRNF-008', lastReading: 47.6, lastUpdate: now - 60 * 9 },
    { id: 'TRNF-009', lastReading: 61.9, lastUpdate: now - 60 * 3 },
    { id: 'TRNF-010', lastReading: 39.8, lastUpdate: now - 60 * 41 },
    { id: 'TRNF-011', lastReading: 54.1, lastUpdate: now - 60 * 6 },
    { id: 'TRNF-012', lastReading: 31.7, lastUpdate: now - 60 * 58 },
    { id: 'TRNF-013', lastReading: 69.3, lastUpdate: now - 60 * 5 },
    { id: 'TRNF-014', lastReading: 49.4, lastUpdate: now - 60 * 14 },
    { id: 'TRNF-015', lastReading: 76.8, lastUpdate: now - 60 * 1 },
    { id: 'TRNF-016', lastReading: 28.9, lastUpdate: now - 60 * 77 },
    { id: 'TRNF-017', lastReading: 57.0, lastUpdate: now - 60 * 16 },
    { id: 'TRNF-018', lastReading: 45.2, lastUpdate: now - 60 * 22 },
    { id: 'TRNF-019', lastReading: 83.6, lastUpdate: now - 60 * 2 },
    { id: 'TRNF-020', lastReading: 34.5, lastUpdate: now - 60 * 65 },
  ];

  // Alguns vínculos iniciais (para a tela de vínculo ter dados)
  const links: TransformerLink[] = [
    {
      id: 'TRNF-001',
      signature: 'T-2023-001457',
      registeredAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
      address: 'Rua XV de Novembro, 1000 - Centro',
      location: { lat: -25.4284, lng: -49.2733, address: 'Curitiba - PR' },
    },
    {
      id: 'TRNF-002',
      signature: 'T-2023-002891',
      registeredAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      address: 'Av. Batel, 1500 - Batel',
      location: { lat: -25.4372, lng: -49.2819, address: 'Curitiba - PR' },
    },
    {
      id: 'TRNF-005',
      signature: 'T-2022-009113',
      registeredAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 22).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      address: 'R. Comendador Araújo, 800 - Centro',
      location: { lat: -25.4367, lng: -49.2772, address: 'Curitiba - PR' },
    },
    {
      id: 'TRNF-007',
      signature: 'T-2021-004204',
      registeredAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 31).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
      address: 'Av. Sete de Setembro, 4200 - Água Verde',
      location: { lat: -25.4584, lng: -49.2849, address: 'Curitiba - PR' },
    },
    {
      id: 'TRNF-009',
      signature: 'T-2024-000771',
      registeredAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
      address: 'R. Mateus Leme, 2000 - Centro Cívico',
      location: { lat: -25.4167, lng: -49.2681, address: 'Curitiba - PR' },
    },
    {
      id: 'TRNF-011',
      signature: 'T-2020-007902',
      registeredAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
      address: 'R. Francisco Rocha, 100 - Batel',
      location: { lat: -25.4417, lng: -49.2836, address: 'Curitiba - PR' },
    },
    {
      id: 'TRNF-013',
      signature: 'T-2019-003318',
      registeredAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString(),
      address: 'Av. República Argentina, 3100 - Portão',
      location: { lat: -25.4776, lng: -49.2934, address: 'Curitiba - PR' },
    },
    {
      id: 'TRNF-015',
      signature: 'T-2024-001998',
      registeredAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
      address: 'R. Padre Anchieta, 1800 - Bigorrilho',
      location: { lat: -25.4349, lng: -49.2979, address: 'Curitiba - PR' },
    },
    {
      id: 'TRNF-019',
      signature: 'T-2018-002041',
      registeredAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 120).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      address: 'R. João Gualberto, 1500 - Alto da Glória',
      location: { lat: -25.4162, lng: -49.2597, address: 'Curitiba - PR' },
    },
  ];

  // Alertas/histograma simulados
  const alerts = [
    {
      id: 'TRNF-001',
      temperature: 82.3,
      sample_time: now - 60 * 8,
      created_at: now - 60 * 8,
    },
    {
      id: 'TRNF-015',
      temperature: 88.7,
      sample_time: now - 60 * 3,
      created_at: now - 60 * 3,
    },
    {
      id: 'TRNF-019',
      temperature: 91.2,
      sample_time: now - 60 * 2,
      created_at: now - 60 * 2,
    },
  ];

  const histogram = [
    { id: 'TRNF-002', warning_points: 7 },
    { id: 'TRNF-005', warning_points: 5 },
    { id: 'TRNF-007', warning_points: 6 },
    { id: 'TRNF-009', warning_points: 4 },
    { id: 'TRNF-011', warning_points: 5 },
    { id: 'TRNF-013', warning_points: 8 },
    { id: 'TRNF-015', warning_points: 9 },
    { id: 'TRNF-019', warning_points: 10 },
  ];

  globalAny.__TERMO_SENSE_MOCK_DB__ = {
    links,
    sensors: baseSensors,
    alerts,
    histogram,
  };

  return globalAny.__TERMO_SENSE_MOCK_DB__;
}

function formatTime(timestampSeconds: number): string {
  const date = new Date(timestampSeconds * 1000);
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  };
  const formatted = date.toLocaleString('pt-BR', options);
  return formatted.replace(',', ' às');
}

function getStatus(temperature: number, hasAlert: boolean, warningPoints: number): MockTransformerStatus {
  const WARNING_POINTS_THRESHOLD = 5;
  const CRITICAL_TEMP_THRESHOLD = 65;
  const SEVERE_TEMP_THRESHOLD = 50;

  if (hasAlert) return 'critical';
  if (warningPoints >= WARNING_POINTS_THRESHOLD && temperature >= CRITICAL_TEMP_THRESHOLD) return 'critical';
  if (warningPoints >= WARNING_POINTS_THRESHOLD && temperature >= SEVERE_TEMP_THRESHOLD) return 'severe';
  return 'adequate';
}

function getCopelLocation(signature: string): { address: string; city: string; lat: number; lng: number } {
  // Mantém compatibilidade com o endpoint real (que já tem um mapa simples)
  const COPEL_LOCATION_MAP: Record<string, { address: string; city: string; lat: number; lng: number }> = {
    'TR-002': {
      address: 'Av. Prof. Almeida Prado, 520 - Butantã',
      city: 'São Paulo',
      lat: -23.555331,
      lng: -46.734554,
    },
    DEFAULT: { address: 'Rua das Flores, 100', city: 'Curitiba', lat: -25.43, lng: -49.27 },
  };

  return COPEL_LOCATION_MAP[signature] || COPEL_LOCATION_MAP.DEFAULT;
}

export function mockListLinks(): TransformerLink[] {
  return ensureMockDb().links;
}

export function mockFindBySignature(signature: string): TransformerLink | null {
  const db = ensureMockDb();
  return db.links.find(l => l.signature === signature) ?? null;
}

export function mockFindByDeviceId(id: string): TransformerLink | null {
  const db = ensureMockDb();
  return db.links.find(l => l.id === id) ?? null;
}

export function mockCheckConflicts(id?: string, signature?: string): ConflictCheckResult {
  const existingBySignature = signature ? mockFindBySignature(signature) : null;
  const existingByDeviceId = id ? mockFindByDeviceId(id) : null;

  const result: ConflictCheckResult = { hasConflict: false };

  if (existingBySignature && existingBySignature.id !== id) {
    result.hasConflict = true;
    result.existingSignature = {
      id: existingBySignature.id,
      signature: existingBySignature.signature,
      registeredAt: existingBySignature.registeredAt,
    };
    result.conflictType = 'signature';
  }

  if (existingByDeviceId && existingByDeviceId.signature !== signature) {
    result.hasConflict = true;
    result.existingDevice = {
      id: existingByDeviceId.id,
      signature: existingByDeviceId.signature,
      registeredAt: existingByDeviceId.registeredAt,
    };
    result.conflictType = result.conflictType === 'signature' ? 'both' : 'device';
  }

  if (result.hasConflict) {
    const parts: string[] = [];
    if (result.existingSignature) {
      parts.push(
        `O transformador "${result.existingSignature.signature}" já está vinculado ao dispositivo "${result.existingSignature.id}".`
      );
    }
    if (result.existingDevice) {
      parts.push(
        `O dispositivo "${result.existingDevice.id}" já está vinculado ao transformador "${result.existingDevice.signature}".`
      );
    }
    result.message = parts.join(' ');
  }

  return result;
}

export function mockUpsertLink(dto: CreateLinkRequestDTO, forceUpdate: boolean): LinkResponseDTO {
  const db = ensureMockDb();

  const existingBySignature = mockFindBySignature(dto.signature);
  const existingByDeviceId = mockFindByDeviceId(dto.id);
  const isUpdate = !!existingBySignature && existingBySignature.id === dto.id;

  if (!forceUpdate && !isUpdate) {
    if (existingBySignature && existingBySignature.id !== dto.id) {
      throw Object.assign(new Error('Conflito detectado'), {
        name: 'ConflictError',
        conflicts: {
          hasConflict: true,
          conflictType: 'signature',
          existingSignature: {
            id: existingBySignature.id,
            signature: existingBySignature.signature,
            registeredAt: existingBySignature.registeredAt,
          },
          message: `O transformador "${existingBySignature.signature}" já está vinculado ao dispositivo "${existingBySignature.id}".`,
        } satisfies ConflictCheckResult,
      });
    }

    if (existingByDeviceId && existingByDeviceId.signature !== dto.signature) {
      throw Object.assign(new Error('Conflito detectado'), {
        name: 'ConflictError',
        conflicts: {
          hasConflict: true,
          conflictType: 'device',
          existingDevice: {
            id: existingByDeviceId.id,
            signature: existingByDeviceId.signature,
            registeredAt: existingByDeviceId.registeredAt,
          },
          message: `O dispositivo "${existingByDeviceId.id}" já está vinculado ao transformador "${existingByDeviceId.signature}".`,
        } satisfies ConflictCheckResult,
      });
    }
  }

  if (forceUpdate) {
    if (existingByDeviceId && existingByDeviceId.signature !== dto.signature) {
      db.links = db.links.filter(l => l.signature !== existingByDeviceId.signature);
    }
  }

  const nowIso = new Date().toISOString();
  const registeredAt = isUpdate && existingBySignature ? existingBySignature.registeredAt : nowIso;

  // Put (overwrite by signature)
  db.links = db.links.filter(l => l.signature !== dto.signature);
  db.links.push({
    id: dto.id,
    signature: dto.signature,
    registeredAt,
    updatedAt: nowIso,
    address: dto.address,
    location: dto.location,
  });

  return {
    id: dto.id,
    signature: dto.signature,
    registeredAt,
    updatedAt: nowIso,
    isUpdate: isUpdate || forceUpdate,
  };
}

export function mockDeleteBySignature(signature: string): void {
  const db = ensureMockDb();
  db.links = db.links.filter(l => l.signature !== signature);
}

export function mockDeleteByDeviceId(id: string): boolean {
  const existing = mockFindByDeviceId(id);
  if (!existing) return false;
  mockDeleteBySignature(existing.signature);
  return true;
}

export function mockGetTransformersResponse() {
  const db = ensureMockDb();
  const histogramMap = new Map(db.histogram.map(h => [h.id, h.warning_points]));
  const alertsSet = new Set(db.alerts.map(a => a.id));

  // Lista de transformadores vinculados (links)
  const transformers = db.links.map(link => {
    const sensor = db.sensors.find(s => s.id === link.id);
    const temperature = sensor?.lastReading ?? 0;
    const lastUpdate = sensor?.lastUpdate ? formatTime(sensor.lastUpdate) : '--:--';
    const warningPoints = histogramMap.get(link.id) ?? 0;
    const hasAlert = alertsSet.has(link.id);

    const copelLocation = getCopelLocation(link.signature);

    return {
      id: link.id,
      name: link.signature,
      address: link.address ?? copelLocation.address,
      city: copelLocation.city,
      temperature,
      lastUpdate,
      status: getStatus(temperature, hasAlert, warningPoints),
      hasWarning: warningPoints >= 5,
      hasAlert,
      location: {
        lat: link.location?.lat ?? copelLocation.lat,
        lng: link.location?.lng ?? copelLocation.lng,
      },
    };
  });

  transformers.sort((a, b) => b.temperature - a.temperature);

  const stats = {
    total: transformers.length,
    critical: transformers.filter(t => t.status === 'critical').length,
    severe: transformers.filter(t => t.status === 'severe').length,
    adequate: transformers.filter(t => t.status === 'adequate').length,
    withWarnings: transformers.filter(t => t.hasWarning).length,
    withAlerts: transformers.filter(t => t.hasAlert).length,
  };

  return { transformers, stats };
}

export function mockGetTransformerDetailResponse(deviceId: string, startTimestamp: number, endTimestamp: number) {
  const db = ensureMockDb();

  const start = Math.max(startTimestamp, endTimestamp - 7 * 24 * 60 * 60);
  const end = endTimestamp;

  // Gera leituras a cada 10 minutos (cap para não explodir)
  const step = 10 * 60;
  const maxPoints = 1200;
  const total = Math.min(Math.floor((end - start) / step) + 1, maxPoints);

  const sensor = db.sensors.find(s => s.id === deviceId);
  const base = sensor?.lastReading ?? 45;

  const data = Array.from({ length: total }).map((_, i) => {
    const sample_time = start + i * step;
    const dailyWave = Math.sin((i / 144) * Math.PI * 2) * 4;
    const noise = (Math.random() * 2 - 1) * 1.2;
    const temperature = Math.round((base + dailyWave + noise) * 10) / 10;
    return { id: deviceId, sample_time, temperature };
  });

  const current = data.length ? data[data.length - 1] : null;

  const link = mockFindByDeviceId(deviceId);

  return {
    data,
    current: current ? { temperature: current.temperature, sample_time: current.sample_time } : null,
    transformer: {
      id: deviceId,
      signature: link?.signature ?? deviceId,
      name: link?.signature ?? deviceId,
    },
    meta: {
      count: data.length,
      start_time: start,
      end_time: end,
    },
  };
}

export function mockGetAlertsResponse() {
  const db = ensureMockDb();

  // Mapa id -> signature
  const idToSignature = new Map(db.links.map(l => [l.id, l.signature]));

  const alerts = db.alerts.map(a => {
    const signature = idToSignature.get(a.id) ?? `Device-${a.id}`;
    const loc = getCopelLocation(signature);
    return {
      id: a.id,
      signature,
      address: loc.address,
      city: loc.city,
      temperature: a.temperature,
      sampleTime: formatTime(a.sample_time),
      createdAt: formatTime(a.created_at),
      location: { lat: loc.lat, lng: loc.lng },
    };
  });

  const alertIds = new Set(db.alerts.map(a => a.id));
  const warnings = db.histogram
    .filter(h => h.warning_points >= 5 && !alertIds.has(h.id))
    .map(h => {
      const signature = idToSignature.get(h.id) ?? `Device-${h.id}`;
      const loc = getCopelLocation(signature);
      return {
        id: h.id,
        signature,
        address: loc.address,
        city: loc.city,
        warningPoints: h.warning_points,
        location: { lat: loc.lat, lng: loc.lng },
      };
    });

  alerts.sort((a, b) => b.temperature - a.temperature);
  warnings.sort((a, b) => b.warningPoints - a.warningPoints);

  return {
    alerts,
    warnings,
    stats: {
      totalAlerts: alerts.length,
      totalWarnings: warnings.length,
      total: alerts.length + warnings.length,
    },
  };
}

export function mockGetSensorsResponse() {
  const db = ensureMockDb();
  const linkedSensorsMap = new Map(db.links.map(l => [l.id, l.signature]));

  const sensors = db.sensors.map(s => {
    const isLinked = linkedSensorsMap.has(s.id);
    return {
      id: s.id,
      lastReading: s.lastReading,
      lastUpdate: new Date(s.lastUpdate * 1000).toISOString(),
      isLinked,
      linkedTo: isLinked ? linkedSensorsMap.get(s.id) : undefined,
    };
  });

  const pending = sensors.filter(s => !s.isLinked);
  const linked = sensors.filter(s => s.isLinked);

  return {
    sensors,
    pending,
    linked,
    stats: {
      total: sensors.length,
      pending: pending.length,
      linked: linked.length,
    },
  };
}
