import { useQuery } from '@tanstack/react-query'
import { fetchClients } from './client-api'

export function useClients() {
  return useQuery({ queryKey: ['clients'], queryFn: fetchClients })
}
