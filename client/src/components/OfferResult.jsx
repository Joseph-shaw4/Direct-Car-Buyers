export default function OfferResult({ formData, onReset }) {
  return (
    <div className="flex-1 bg-gray-50 py-16 px-4">
      <div className="max-w-lg mx-auto text-center step-enter">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">We've Got Your Details!</h1>
        <p className="text-gray-600 text-lg mb-8">
          One of our team will be in touch within <span className="font-semibold text-gray-900">2 hours</span> to discuss your offer and arrange a free inspection.
        </p>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8 text-left">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Your submission</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Vehicle</span>
              <span className="font-semibold text-gray-900">{formData.year} {formData.make} {formData.model}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Condition</span>
              <span className="font-semibold text-gray-900 capitalize">{formData.condition}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Odometer</span>
              <span className="font-semibold text-gray-900">{Number(formData.odometer).toLocaleString('en-AU')} km</span>
            </div>
            <div className="border-t border-gray-100 pt-3 flex justify-between">
              <span className="text-gray-600">Contact</span>
              <span className="font-semibold text-gray-900">{formData.name}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="tel:1800000000"
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call Us Now
          </a>
          <button
            onClick={onReset}
            className="border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Submit Another Car
          </button>
        </div>
      </div>
    </div>
  )
}
