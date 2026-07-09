interface BuildingSelectorProps {
  buildings: string[];
  selectedBuilding: string;
  onSelect: (building: string) => void;
}

export function BuildingSelector({
  buildings,
  selectedBuilding,
  onSelect,
}: BuildingSelectorProps) {
  return (
    <div className="mt-6">
      <p className="mb-3 text-sm font-medium text-zinc-700">건물 선택</p>
      <div className="flex flex-wrap gap-3">
        {buildings.map((building) => {
          const active = building === selectedBuilding
          return (
            <button
              key={building}
              type="button"
              onClick={() => onSelect(building)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'bg-zinc-900 text-white shadow-lg shadow-zinc-200'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-amber-50 hover:text-zinc-900'
              }`}
            >
              {building}
            </button>
          )
        })}
      </div>
    </div>
  )
}
