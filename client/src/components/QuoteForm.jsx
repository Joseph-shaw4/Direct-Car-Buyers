import { useState } from 'react'
import VehicleDetails from './steps/VehicleDetails'
import ConditionMileage from './steps/ConditionMileage'
import ContactDetails from './steps/ContactDetails'

const STEPS = [
  { label: 'Vehicle', title: 'Tell us about your car' },
  { label: 'Condition', title: 'Condition & mileage' },
  { label: 'Contact', title: 'Your contact details' }
]

function isStepValid(step, data) {
  if (step === 0) return data.make && data.model && data.year
  if (step === 1) return data.condition && data.odometer
  if (step === 2) return data.name && data.phone && data.email && data.postcode && data.privacyAgreed
  return false
}

export default function QuoteForm({ formData, setFormData, onSubmit, onBack }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [submitting, setSubmitting] = useState(false)

  const update = patch => setFormData(prev => ({ ...prev, ...patch }))

  const handleNext = () => {
    if (currentStep < 2) setCurrentStep(s => s + 1)
  }

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(s => s - 1)
    else onBack()
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      await onSubmit()
    } finally {
      setSubmitting(false)
    }
  }

  const valid = isStepValid(currentStep, formData)

  return (
    <div className="flex-1 bg-gray-50 py-10 px-4">
      <div className="max-w-lg mx-auto">
        <button
          onClick={handleBack}
          className="flex items-center gap-1 text-gray-500 hover:text-gray-700 text-sm mb-6 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Progress */}
          <div className="flex items-center mb-8">
            {STEPS.map((s, i) => (
              <div key={i} className="flex items-center flex-1 last:flex-none">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors ${
                  i < currentStep
                    ? 'bg-blue-600 text-white'
                    : i === currentStep
                    ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  {i < currentStep ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : i + 1}
                </div>
                <span className={`ml-2 text-xs font-medium hidden sm:block ${i === currentStep ? 'text-blue-600' : 'text-gray-400'}`}>
                  {s.label}
                </span>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-3 ${i < currentStep ? 'bg-blue-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-6">{STEPS[currentStep].title}</h2>

          {currentStep === 0 && <VehicleDetails data={formData} onChange={update} />}
          {currentStep === 1 && <ConditionMileage data={formData} onChange={update} />}
          {currentStep === 2 && <ContactDetails data={formData} onChange={update} />}

          <div className="mt-8">
            {currentStep < 2 ? (
              <button
                onClick={handleNext}
                disabled={!valid}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!valid || submitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                {submitting ? 'Submitting...' : 'Submit My Details'}
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          Takes less than 60 seconds · No obligation
        </p>
      </div>
    </div>
  )
}
