// Community: social pages, everyone's reviews, and the "Review us" form
import { useState } from 'react'
import CommunityHero from '../components/community/CommunityHero.jsx'
import CommunityReviews from '../components/community/CommunityReviews.jsx'
import ReviewUsSection from '../components/community/ReviewUsSection.jsx'
import SocialSection from '../components/community/SocialSection.jsx'
import PageLayout from '../components/layout/PageLayout.jsx'
import { useToast } from '../hooks/useToast.js'

export default function CommunityPage() {
  const showToast = useToast()
  const [reviewsPlace, setReviewsPlace] = useState('court')
  const [formPlace, setFormPlace] = useState('ash')
  const [savedCount, setSavedCount] = useState(0)

  // after saving, show the reviews of that business starting with the new one
  function reviewSaved(place, wasUpdate) {
    setReviewsPlace(place)
    setSavedCount((count) => count + 1)
    const where = place === 'ash' ? 'At Ash Lounge' : 'On the court'
    showToast(wasUpdate ? `Your review under “${where}” is updated` : `Thank you! Your review is now live under “${where}”`)
    setTimeout(() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  return (
    <PageLayout>
      <CommunityHero />
      <SocialSection />
      <CommunityReviews place={reviewsPlace} onPlaceChange={setReviewsPlace} resetKey={savedCount} />
      <ReviewUsSection place={formPlace} onPlaceChange={setFormPlace} onSaved={reviewSaved} />
    </PageLayout>
  )
}
