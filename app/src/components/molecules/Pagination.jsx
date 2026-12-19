// Molecule kept for the earlier list version; S2 now uses SelectionGrid instead.
import { Text } from 'react-native'

export default function Pagination({ page, pageCount }) {
  return <Text>Page {page} of {pageCount}</Text>
}
