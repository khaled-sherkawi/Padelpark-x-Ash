// Pill button in the designers' two styles:
//   lime  = lime fill, dark green text ("Explore Membership", "View Menu")
//   green = dark green fill, lime text ("Join Now", "Cancel Subscription")
//   outline = white with a green outline ("Log out", "Cancel")
// size "large" is 52px high, "small" 40px. Renders a router link with `to`, an external link with `href`.
import { Link } from 'react-router-dom'
import styles from './Button.module.css'

export default function Button({ variant = 'lime', size = 'large', to, href, className = '', children, ...props }) {
  const classes = [styles.button, styles[variant], styles[size], className].join(' ')
  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={classes} {...props}>{children}</a>
  return <button type="button" className={classes} {...props}>{children}</button>
}
