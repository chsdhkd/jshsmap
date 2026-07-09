interface FloorSelectorProps {
  floors: number[];
  selectedFloor: number;
  onSelect: (floor: number) => void;
}

export function FloorSelector({ floors, selectedFloor, onSelect }: FloorSelectorProps) {
  return (
    <div className="mt-4">
      <p className="mb-3 text-sm font-medium text-zinc-700">층 선택</p>
      <div className="flex flex-wrap gap-3">
        {floors.map((floor) => {
          const active = floor === selectedFloor
          return (
            <button
              key={floor}
              type="button"
              onClick={() => onSelect(floor)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'bg-amber-400 text-zinc-900 shadow-lg shadow-amber-200'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-amber-50 hover:text-zinc-900'
              }`}
            >
              {floor}층
            </button>
          )
        })}
      </div>
    </div>
  )
}
