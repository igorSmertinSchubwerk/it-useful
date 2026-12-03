import { z } from 'zod'
import { createApiClient } from './client'
import {
  plantCareEntrySchema,
  plantDetailSchema,
  plantListSchema,
} from './contracts'
import type { PlantCareKind, PlantWriteRequest } from './contracts'

export function createPlantsApi(client = createApiClient()) {
  const plant = (id: string) => `/plants/${encodeURIComponent(id)}`
  const entry = (id: string) => `/plant-care-entries/${encodeURIComponent(id)}`
  return {
    list: (signal?: AbortSignal) =>
      client.request('/plants', z.array(plantListSchema), { signal }),
    get: (id: string, signal?: AbortSignal) =>
      client.request(plant(id), plantDetailSchema, { signal }),
    create: (body: PlantWriteRequest) =>
      client.request('/plants', plantDetailSchema, {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    update: (id: string, body: PlantWriteRequest) =>
      client.request(plant(id), plantDetailSchema, {
        method: 'PUT',
        body: JSON.stringify(body),
      }),
    remove: (id: string) =>
      client.request(plant(id), z.undefined(), { method: 'DELETE' }),
    calendar: (signal?: AbortSignal) =>
      client.request('/plant-care-entries', z.array(plantCareEntrySchema), {
        signal,
      }),
    addEntry: (
      plantId: string,
      body: { kind: PlantCareKind; dueOn: string; doneOn: string | null },
    ) =>
      client.request(`${plant(plantId)}/care-entries`, plantCareEntrySchema, {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    markDone: (id: string, doneOn: string | null) =>
      client.request(`${entry(id)}/done`, plantCareEntrySchema, {
        method: 'PUT',
        body: JSON.stringify({ doneOn }),
      }),
  }
}
