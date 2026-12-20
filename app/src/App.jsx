// Root container: route, state and the three onboarding elements.
import { useCallback, useEffect, useRef, useState } from 'react'
import { Pressable, SafeAreaView, StatusBar, Text, View } from 'react-native'
import { SpotlightTourProvider } from 'react-native-spotlight-tour'
import usersSeed from './data/users.json'
import {
  clearOnboardingFlags,
  O1_KEY,
  O2_KEY,
  O3_KEY,
  ONBOARDING_KEY,
  readFlag,
  readOnboardingEnabled,
  writeFlag,
} from './lib/onboarding'
import { buildO1Steps } from './tours/O1Tour'
import { setLayoutScreen } from './lib/layout-log'
import { normalizeEmail } from './lib/validation'
import { s, colors } from './theme'

import S1RequestLink from './pages/01/S1_RequestLink'
import E1InvalidRequest from './pages/01/E1_InvalidRequest'
import S2EnterPassword from './pages/01/S2_EnterPassword'
import E2PasswordError from './pages/01/E2_PasswordError'
import S3ChooseRole from './pages/01/S3_ChooseRole'
import S4CreateClub from './pages/01/S4_CreateClub'
import E4MissingClubName from './pages/01/E4_MissingClubName'
import S5Dashboard from './pages/01/S5_Dashboard'
import S1OwnerHome from './pages/02/S1_OwnerHome'
import S2UserList from './pages/02/S2_UserList'
import S3AddUser from './pages/02/S3_AddUser'
import E1ValidationErrors from './pages/02/E1_ValidationErrors'
import S4UserProfile from './pages/02/S4_UserProfile'
import S5EditUser from './pages/02/S5_EditUser'
import S6NoResults from './pages/02/S6_NoResults'
import S7NoUsers from './pages/02/S7_NoUsers'
import S8DeleteConfirmation from './pages/02/S8_DeleteConfirmation'
import S9MarkedUsers from './pages/02/S9_MarkedUsers'
import S10AllSelected from './pages/02/S10_AllSelected'
import S11DeleteConfirmation from './pages/02/S11_DeleteConfirmation'

const PAGES_01 = {
  S1: S1RequestLink, E1: E1InvalidRequest, S2: S2EnterPassword, E2: E2PasswordError,
  S3: S3ChooseRole, S4: S4CreateClub, E4: E4MissingClubName, S5: S5Dashboard,
}
const PAGES_02 = {
  S1: S1OwnerHome, S2: S2UserList, S3: S3AddUser, E1: E1ValidationErrors,
  S4: S4UserProfile, S5: S5EditUser, S6: S6NoResults, S7: S7NoUsers,
  S8: S8DeleteConfirmation, S9: S9MarkedUsers, S10: S10AllSelected, S11: S11DeleteConfirmation,
}
const EMPTY_FORM = { name: '', lastName: '', email: '', joinDate: '', role: '' }
const O1_STEPS = buildO1Steps()

export default function App() {
  const tourRef = useRef(null)
  const startTour = useCallback(() => tourRef.current?.start(), [])
  return (
    <SpotlightTourProvider
      ref={tourRef}
      steps={O1_STEPS}
      motion="fade"
      overlayColor={colors.ink}
      overlayOpacity={0.72}
      onStop={() => writeFlag(O1_KEY)}
      onBackdropPress="stop"
    >
      <AppContent startTour={startTour} />
    </SpotlightTourProvider>
  )
}

function AppContent({ startTour }) {
  const suppressTapUntil = useRef(0)
  const [story, setStory] = useState('02')
  const [route, setRoute] = useState('S1')
  const [linkForm, setLinkForm] = useState({ email: '', terms: false })
  const [password, setPassword] = useState('')
  const [club, setClub] = useState({ name: '', description: '', logo: null, role: 'Owner' })
  const [users, setUsers] = useState(usersSeed)
  const [selectedId, setSelectedId] = useState(usersSeed[0].id)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [query, setQuery] = useState('')
  const [pendingDelete, setPendingDelete] = useState(null)
  const [selectedIds, setSelectedIds] = useState([])
  const [dragActive, setDragActive] = useState(false)
  const [o1Requested, setO1Requested] = useState(false)
  const [o1Active, setO1Active] = useState(false)
  const [o1Done, setO1Done] = useState(false)
  const [o2Shown, setO2Shown] = useState(false)
  const [o2Done, setO2Done] = useState(false)
  const [o3Shown, setO3Shown] = useState(false)
  const [o3Done, setO3Done] = useState(false)
  const [onboardingEnabled, setOnboardingEnabled] = useState(true)

  useEffect(() => {
    setLayoutScreen(`${story}-${route}`)
    console.log('[NAV] ' + story + '-' + route)
  }, [story, route])

  // Side effects only: load persisted flags on mount.
  useEffect(() => {
    let alive = true
    const load = async () => {
      const [o1, o2, o3, enabled] = await Promise.all([
        readFlag(O1_KEY), readFlag(O2_KEY), readFlag(O3_KEY), readOnboardingEnabled(),
      ])
      if (alive) {
        setO1Done(o1)
        setO2Done(o2)
        setO3Done(o3)
        setOnboardingEnabled(enabled)
      }
    }
    load()
    return () => { alive = false }
  }, [])

  // O1 starts on the first S2 visit for a new owner.
  useEffect(() => {
    if (story !== '02' || route !== 'S2' || !onboardingEnabled || o1Done || users.length === 0) return
    setO1Active(true)
    setO1Requested(false)
    const startTimer = setTimeout(() => startTour(), 250)
    const doneTimer = setTimeout(() => setO1Done(true), 350)
    return () => {
      clearTimeout(startTimer)
      clearTimeout(doneTimer)
    }
  }, [story, route, onboardingEnabled, o1Done, users.length, startTour])

  // O2: first time the marked state opens, even when entered by a long press that selects a tile.
  // The tip is dismissed by Got it or by the first short selection on S9.
  useEffect(() => {
    console.log('[O2] route=' + route + ' enabled=' + onboardingEnabled + ' done=' + o2Done + ' shown=' + o2Shown + ' selected=' + selectedIds.length)
    if (route !== 'S9' || !onboardingEnabled || o2Done || o2Shown) return
    setO2Shown(true)
  }, [route, onboardingEnabled, o2Done, o2Shown])

  // O3: first time S7 opens with no users.
  useEffect(() => {
    if (route !== 'S7' || users.length !== 0 || !onboardingEnabled || o3Done) return
    setO3Shown(true)
  }, [route, users.length, onboardingEnabled, o3Done])

  useEffect(() => {
    if (route === 'S2' && users.length === 0) setRoute('S7')
  }, [route, users.length])

  const navigate = (id) => {
    if (id === 'S3') {
      setForm(EMPTY_FORM)
      setEditingId(null)
    }
    setRoute(users.length === 0 && id === 'S2' ? 'S7' : id)
  }

  const resetDemo = async () => {
    await clearOnboardingFlags()
    setUsers(usersSeed)
    setSelectedId(usersSeed[0].id)
    setForm(EMPTY_FORM)
    setEditingId(null)
    setQuery('')
    setSelectedIds([])
    setPendingDelete(null)
    setO1Done(false)
    setO2Done(false)
    setO3Done(false)
    setO1Requested(false)
    setO1Active(false)
    setO2Shown(false)
    setO3Shown(false)
    setOnboardingEnabled(true)
    setStory('02')
    setRoute('S1')
  }

  const startEdit = (user) => {
    setSelectedId(user.id)
    setEditingId(user.id)
    setForm({ name: user.name, lastName: user.lastName, email: user.email, joinDate: user.joinDate, role: user.role })
    setRoute('S5')
  }

  const saveUser = (values) => {
    const clean = {
      ...values,
      name: values.name.trim(),
      lastName: values.lastName.trim(),
      email: normalizeEmail(values.email),
      joinDate: values.joinDate.trim(),
    }
    if (editingId) {
      setUsers((prev) => prev.map((u) => (u.id === editingId ? { ...u, ...clean } : u)))
      setRoute('S4')
    } else {
      const id = Date.now()
      setUsers((prev) => [...prev, { id, ...clean }])
      setSelectedId(id)
      setRoute('S2')
    }
    setEditingId(null)
  }

  const confirmDelete = () => {
    const next = pendingDelete?.type === 'bulk' ? [] : users.filter((u) => u.id !== pendingDelete?.id)
    setUsers(next)
    setPendingDelete(null)
    setRoute(next.length === 0 ? 'S7' : 'S2')
  }

  const toggleSelected = (id) => {
    if (Date.now() < suppressTapUntil.current) return
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const allSelected = users.length > 0 && selectedIds.length === users.length
  const selectAll = () => {
    if (allSelected) {
      setSelectedIds([])
      setRoute('S9')
    } else {
      setSelectedIds(users.map((user) => user.id))
      setRoute('S10')
    }
  }

  const confirmMassDelete = () => {
    const next = users.filter((user) => !selectedIds.includes(user.id))
    setUsers(next)
    setSelectedIds([])
    setRoute(next.length === 0 ? 'S7' : 'S2')
  }

  const toggleOnboarding = async () => {
    const next = !onboardingEnabled
    setOnboardingEnabled(next)
    await writeFlag(ONBOARDING_KEY, next)
    if (!next) {
      setO2Shown(false)
      setO3Shown(false)
      setO1Active(false)
    }
  }

  const reopenOnboarding = async () => {
    setOnboardingEnabled(true)
    await writeFlag(ONBOARDING_KEY, true)
    if (route === 'S9') setO2Shown(true)
    else if (route === 'S7') setO3Shown(true)
    else if (route === 'S2') {
      await writeFlag(O1_KEY, false)
      setO1Done(false)
      setO1Requested(true)
    }
  }

  const Page = story === '01' ? PAGES_01[route] ?? PAGES_01.S1 : PAGES_02[route] ?? PAGES_02.S1
  const p1 = {
    navigate,
    onOpenUsers: () => { setStory('02'); setRoute(users.length === 0 ? 'S7' : 'S2') },
    linkForm, setLinkForm, password, setPassword, club, setClub,
  }
  const p2 = {
    navigate,
    onManage: () => {
      setStory('02')
      setRoute(users.length === 0 ? 'S7' : 'S2')
      if (users.length > 0) setO1Requested(true)
    },
    users, selectedId, setSelectedId, form, setForm, editingId,
    query, setQuery, pendingDelete, setPendingDelete, startEdit, saveUser, confirmDelete,
    onAdd: () => { setForm(EMPTY_FORM); setEditingId(null); setRoute('S3') },
    onNoResults: () => setRoute('S6'),
    o1Active,
    onOpenO1: async () => {
      await writeFlag(O1_KEY, false)
      setO1Done(false)
      setO1Requested(true)
    },
    selected: selectedIds,
    onToggle: toggleSelected,
    onLongPress: (id) => {
      suppressTapUntil.current = Date.now() + 700
      setDragActive(true)
      if (route === 'S2') {
        setSelectedIds([id])
        setRoute('S9')
      }
    },
    onCancelSelection: () => {
      setSelectedIds([])
      setDragActive(false)
      setRoute('S2')
    },
    dragActive,
    onSelectAll: selectAll,
    allSelected,
    onMassDelete: () => setRoute('S11'),
    showO2: o2Shown,
    onDismissO2: async () => {
      setO2Shown(false)
      setO2Done(true)
      await writeFlag(O2_KEY)
    },
    showO3: o3Shown,
    onLoadExamples: async () => {
      setUsers(usersSeed)
      setO3Shown(false)
      setO3Done(true)
      await writeFlag(O3_KEY)
      setRoute('S2')
    },
    onStartEmpty: async () => {
      setUsers([])
      setO3Shown(false)
      setO3Done(true)
      await writeFlag(O3_KEY)
    },
    onOpenO3: async () => {
      await writeFlag(O3_KEY, false)
      setO3Done(false)
      setO3Shown(true)
    },
    selectedCount: selectedIds.length,
    confirmMassDelete,
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: s.page.backgroundColor }}>
      <StatusBar translucent={false} backgroundColor={s.page.backgroundColor} barStyle="dark-content" />
      <View style={{ height: 44, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12 }}>
        <Pressable
          onPress={() => { setStory('01'); setRoute('S1') }}
          accessibilityRole="button"
          accessibilityLabel="Open US1"
          style={{ height: 32, borderRadius: 16, backgroundColor: colors.primary, paddingHorizontal: 14, justifyContent: 'center' }}
        >
          <Text style={{ color: colors.onPrimary, fontSize: 13, fontWeight: '800' }}>US1</Text>
        </Pressable>
        {story === '01' ? (
          <Pressable
            onPress={() => { setStory('02'); setRoute('S1') }}
            accessibilityRole="button"
            accessibilityLabel="Back to US2"
            style={{ height: 32, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.outline, paddingHorizontal: 14, justifyContent: 'center' }}
          >
            <Text style={{ color: colors.primary, fontSize: 13, fontWeight: '800' }}>Back to US2</Text>
          </Pressable>
        ) : null}
      </View>
      <View style={{ flex: 1 }}>
        <Page key={`${story}-${route}`} {...(story === '01' ? p1 : p2)} />
      </View>

    </SafeAreaView>
  )
}
