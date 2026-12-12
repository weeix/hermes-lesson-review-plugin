// Use the real query library for the interaction tests that depend on refetch timing.
import { useSyncExternalStore } from 'react'
export * from './sdk-stub.mjs'
export { useQuery, useQueryClient } from '@tanstack/react-query'

export const useValue = atom => atom.listen ? useSyncExternalStore(atom.listen, atom.get) : atom.get()
