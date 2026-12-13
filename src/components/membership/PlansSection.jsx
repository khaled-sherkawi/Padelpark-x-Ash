// "Choose your membership": the three plans
import { useNavigate } from 'react-router-dom'
import { PLANS } from '../../data/plans.js'
import { useAuth } from '../../hooks/useAuth.js'
import { useToast } from '../../hooks/useToast.js'
import { joinPlan } from '../../services/membershipService.js'
import { imageUrl } from '../../utils/images.js'
import PlanCard from './PlanCard.jsx'
import styles from './PlansSection.module.css'

export default function PlansSection() {
  const { user, refresh } = useAuth()
  const showToast = useToast()
  const navigate = useNavigate()

  function join(plan) {
    if (!user) {
      showToast('Create an account first to join the club')
      navigate('/signup')
      return
    }
    joinPlan(user.email, plan.name, 'month')
    refresh()
    showToast(`Welcome to the club! You’re now ${/^[AEIOU]/i.test(plan.name) ? 'an' : 'a'} ${plan.name} ($${plan.monthly}/month)`)
    navigate('/profile')
  }

  return (
    <section id="plans" className={styles.section}>
      <div className={styles.content}>
        <h2 className={styles.title}>
          Choose your
          <img src={imageUrl('membership/script-membership.png')} alt="membership" />
        </h2>
        <div className={styles.plans}>
          {PLANS.map((plan) => <PlanCard key={plan.name} plan={plan} featured={plan.popular} onJoin={join} />)}
        </div>
      </div>
    </section>
  )
}
