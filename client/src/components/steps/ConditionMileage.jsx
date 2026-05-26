const CONDITIONS = [
  { value: 'excellent', label: 'Excellent', desc: 'Like new, no visible wear' },
  { value: 'good',      label: 'Good',      desc: 'Minor wear, well maintained' },
  { value: 'fair',      label: 'Fair',      desc: 'Some wear or minor damage' },
  { value: 'poor',      label: 'Poor',      desc: 'Major damage or not running' }
]

function formatKm(val) {
  if (!val) return ''
  return Number(val.replace(/\D/g, '')).toLocaleString('en-AU')
}

export default function ConditionMileage({ data, onChange }) {
  const handleKm = e => {
    const raw = e.target.value.replace(/\D/g, '')
    onChange({ odometer: raw })
  }

  return (
    <div className="space-y-6 step-enter">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">Condition</label>
        <div className="grid grid-cols-2 gap-3">
          {CONDITIONS.map(c => (
            <button
              key={c.value}
              type="button"
              onClick={() => onChange({ condition: c.value })}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                data.condition === c.value
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <div className={`font-semibold text-sm ${data.condition === c.value ? 'text-blue-700' : 'text-gray-900'}`}>
                {c.label}
              </div>
              <div className="text-xs text-gray-500 mt-0.5">{c.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Odometer</label>
        <div className="relative">
          <input
            type="text"
            inputMode="numeric"
            placeholder="e.g. 85,000"
            value={data.odometer ? Number(data.odometer).toLocaleString('en-AU') : ''}
            onChange={handleKm}
            className="w-full border border-gray-300 rounded-lg px-3 py-3 pr-12 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">km</span>
        </div>
      </div>
    </div>
  )
}
