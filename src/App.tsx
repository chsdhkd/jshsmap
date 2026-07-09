import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { BuildingSelector } from './components/BuildingSelector'
import { FloorSelector } from './components/FloorSelector'
import { MapViewer } from './components/MapViewer'
import { RoomCard } from './components/RoomCard'
import { RoomList } from './components/RoomList'
import { SearchBar } from './components/SearchBar'
import roomsData from './data/rooms.json'
import type { Room } from './types'

const roomLibrary = roomsData as Room[]
const popularPlaces = roomLibrary.map((room) => room.name)
const supportedFloorsByBuilding: Record<string, number[]> = {
  본관: [1, 4],
  창의관: [1, 2],
}

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Room[]>([])
  const [selectedBuilding, setSelectedBuilding] = useState('본관')
  const [selectedFloor, setSelectedFloor] = useState(1)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(
    roomLibrary.find((room) => room.building === '본관' && room.floor === 1) ?? roomLibrary[0] ?? null,
  )
  const [isSearching, setIsSearching] = useState(false)
  const [logoSrc, setLogoSrc] = useState('/logo.png')

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      setIsSearching(false)
      return
    }

    setIsSearching(true)
    const timeout = window.setTimeout(() => {
      const query = searchQuery.toLowerCase().trim()
      const matches = roomLibrary.filter((room) => {
        const normalized = `${room.name} ${room.building}`.toLowerCase()
        return normalized.includes(query)
      })
      setSearchResults(matches.slice(0, 6))
      setIsSearching(false)
    }, 220)

    return () => window.clearTimeout(timeout)
  }, [searchQuery])

  const buildingNames = useMemo(
    () =>
      Array.from(new Set(roomLibrary.map((room) => room.building))).filter(
        (building) => supportedFloorsByBuilding[building] !== undefined,
      ),
    [],
  )

  const floorOptions = useMemo(() => {
    return supportedFloorsByBuilding[selectedBuilding] ?? []
  }, [selectedBuilding])

  useEffect(() => {
    if (floorOptions.length === 0) return
    if (!floorOptions.includes(selectedFloor)) {
      setSelectedFloor(floorOptions[0])
    }
  }, [floorOptions, selectedFloor])

  useEffect(() => {
    const fallbackRoom =
      roomLibrary.find((room) => room.building === selectedBuilding && room.floor === selectedFloor) ??
      roomLibrary.find((room) => room.building === selectedBuilding) ??
      roomLibrary[0]

    if (!selectedRoom || selectedRoom.building !== selectedBuilding || selectedRoom.floor !== selectedFloor) {
      setSelectedRoom(fallbackRoom ?? null)
    }
  }, [selectedBuilding, selectedFloor, selectedRoom])

  const visibleRooms = useMemo(
    () => roomLibrary.filter((room) => room.building === selectedBuilding && room.floor === selectedFloor),
    [selectedBuilding, selectedFloor],
  )

  const handleRoomSelect = (room: Room) => {
    setSearchQuery(room.name)
    setSelectedBuilding(room.building)
    setSelectedFloor(room.floor)
    setSelectedRoom(room)
    setSearchResults([room])
  }

  const handlePopularPlace = (name: string) => {
    const matchedRoom = roomLibrary.find((room) => room.name === name)
    if (matchedRoom) {
      handleRoomSelect(matchedRoom)
    }
  }

  const handleLogoError = () => {
    setLogoSrc((current) => {
      if (current.endsWith('.png')) return '/logo.jpg'
      if (current.endsWith('.jpg')) return '/logo.svg'
      return current
    })
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(255,212,0,0.15),_transparent_40%),linear-gradient(180deg,_#fffef8_0%,_#f8fafc_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38 }}
          className="rounded-[32px] border border-zinc-100 bg-white/80 p-6 shadow-[0_25px_80px_-30px_rgba(0,0,0,0.35)] backdrop-blur"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <img
                src={logoSrc}
                alt="전남과학고 로고"
                className="h-20 w-20 rounded-3xl shadow-sm"
                onError={handleLogoError}
              />
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-500">Jeonnam Science High School</p>
                <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
                  전남과학고 길찾기
                </h1>
                <p className="mt-1 text-sm text-zinc-600 sm:text-base">
                  교실, 행정실, 실습실까지 한 번에 확인해보세요.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-zinc-700">
              <div className="font-semibold text-zinc-900">빠른 검색</div>
              <div>본관 · 창의관 · 실습실 · 기숙사</div>
            </div>
          </div>
        </motion.header>

        <main className="mt-8 space-y-6">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="rounded-[32px] border border-zinc-100 bg-white p-5 shadow-[0_25px_80px_-30px_rgba(0,0,0,0.3)]"
          >
            <SearchBar
              query={searchQuery}
              onQueryChange={setSearchQuery}
              suggestions={searchResults}
              onSelect={handleRoomSelect}
              isSearching={isSearching}
            />
            <BuildingSelector buildings={buildingNames} selectedBuilding={selectedBuilding} onSelect={setSelectedBuilding} />
            <FloorSelector floors={floorOptions} selectedFloor={selectedFloor} onSelect={setSelectedFloor} />
          </motion.section>

          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-6">
              <motion.section
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.1 }}
                className="rounded-[32px] border border-zinc-100 bg-white p-5 shadow-[0_18px_70px_-30px_rgba(0,0,0,0.25)]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-amber-500">검색 결과</p>
                    <h2 className="text-xl font-semibold text-zinc-900">원하는 장소를 바로 확인해보세요</h2>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {searchQuery.trim() ? (
                    <motion.div
                      key={searchQuery}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="grid gap-4 md:grid-cols-2"
                    >
                      {searchResults.length > 0 ? (
                        searchResults.map((room) => <RoomCard key={room.name} room={room} onOpen={handleRoomSelect} />)
                      ) : (
                        <div className="rounded-3xl border border-dashed border-zinc-200 bg-zinc-50 p-6 text-sm text-zinc-600 md:col-span-2">
                          검색 결과가 없어요. 건물과 층을 선택해 지도를 열어보세요.
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="popular"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      <div className="mb-4 text-sm text-zinc-600">처음 방문하는 분들을 위해 자주 찾는 장소를 모아두었습니다.</div>
                      <div className="flex flex-wrap gap-2">
                        {popularPlaces.map((place) => (
                          <button
                            key={place}
                            type="button"
                            onClick={() => handlePopularPlace(place)}
                            className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-amber-200 hover:bg-amber-50"
                          >
                            {place}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.16 }}
                className="rounded-[32px] border border-zinc-100 bg-white p-5 shadow-[0_18px_70px_-30px_rgba(0,0,0,0.25)]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-amber-500">이 층의 장소</p>
                    <h2 className="text-xl font-semibold text-zinc-900">현재 층의 모든 실을 빠르게 확인</h2>
                  </div>
                </div>
                <RoomList rooms={visibleRooms} selectedRoom={selectedRoom} onSelect={handleRoomSelect} />
              </motion.section>
            </div>

            <motion.section
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="rounded-[32px] border border-zinc-100 bg-white p-5 shadow-[0_18px_70px_-30px_rgba(0,0,0,0.25)]"
            >
              <MapViewer
                building={selectedBuilding}
                floor={selectedFloor}
                rooms={visibleRooms}
                selectedRoom={selectedRoom}
                onSelectRoom={handleRoomSelect}
              />
            </motion.section>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
