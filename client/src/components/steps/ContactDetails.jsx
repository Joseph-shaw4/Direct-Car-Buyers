export default function ContactDetails({ data, onChange }) {
  return (
    <div className="space-y-5 step-enter">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
        <input
          type="text"
          placeholder="John Smith"
          value={data.name}
          onChange={e => onChange({ name: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
        <input
          type="tel"
          placeholder="04XX XXX XXX"
          value={data.phone}
          onChange={e => onChange({ phone: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
        <input
          type="email"
          placeholder="john@example.com"
          value={data.email}
          onChange={e => onChange({ email: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-3 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Postcode</label>
        <input
          type="text"
          inputMode="numeric"
          maxLength={4}
          placeholder="2000"
          value={data.postcode}
          onChange={e => onChange({ postcode: e.target.value.replace(/\D/g, '') })}
          className="w-full border border-gray-300 rounded-lg px-3 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={data.privacyAgreed}
          onChange={e => onChange({ privacyAgreed: e.target.checked })}
          className="mt-0.5 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <span className="text-sm text-gray-600">
          I agree to the{' '}
          <a href="#" className="text-blue-600 underline hover:text-blue-700">privacy policy</a>
          {' '}and consent to being contacted about my vehicle.
        </span>
      </label>
    </div>
  )
}
