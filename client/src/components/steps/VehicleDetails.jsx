const MAKES = [
  'Toyota', 'Ford', 'Mazda', 'Hyundai', 'Kia', 'Nissan', 'Mitsubishi',
  'Subaru', 'Honda', 'Volkswagen', 'Mercedes-Benz', 'BMW', 'Audi',
  'Holden', 'Jeep', 'Land Rover', 'Tesla', 'Isuzu', 'LDV',
  'Suzuki', 'Lexus', 'Volvo', 'Skoda', 'Peugeot', 'Other'
]

const currentYear = new Date().getFullYear()
const YEARS = Array.from({ length: currentYear - 1989 }, (_, i) => currentYear - i)

export default function VehicleDetails({ data, onChange }) {
  return (
    <div className="space-y-5 step-enter">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Make</label>
        <select
          value={data.make}
          onChange={e => onChange({ make: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value="">Select make...</option>
          {MAKES.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Model</label>
        <input
          type="text"
          placeholder="e.g. Corolla, Ranger, Hilux"
          value={data.model}
          onChange={e => onChange({ model: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Year</label>
        <select
          value={data.year}
          onChange={e => onChange({ year: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
        >
          <option value="">Select year...</option>
          {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>
    </div>
  )
}
