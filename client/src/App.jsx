import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import QuoteForm from './components/QuoteForm'
import OfferResult from './components/OfferResult'
import HowItWorks from './components/HowItWorks'
import TrustBar from './components/TrustBar'
import Footer from './components/Footer'

const INITIAL_FORM = {
  make: '', model: '', year: '',
  condition: '', odometer: '',
  name: '', phone: '', email: '', postcode: '',
  privacyAgreed: false
}

export default function App() {
  const [step, setStep] = useState('home')
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [leadId, setLeadId] = useState(null)

  const handleGetOffer = () => {
    setStep('form')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async () => {
    const res = await fetch('/api/quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    const data = await res.json()
    if (data.success) {
      setLeadId(data.leadId)
      setStep('result')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleReset = () => {
    setFormData(INITIAL_FORM)
    setLeadId(null)
    setStep('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onGetOffer={handleGetOffer} />

      {step === 'home' && (
        <>
          <Hero onGetOffer={handleGetOffer} />
          <HowItWorks />
          <TrustBar />
        </>
      )}

      {step === 'form' && (
        <QuoteForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          onBack={() => setStep('home')}
        />
      )}

      {step === 'result' && (
        <OfferResult formData={formData} onReset={handleReset} />
      )}

      <Footer />
    </div>
  )
}
