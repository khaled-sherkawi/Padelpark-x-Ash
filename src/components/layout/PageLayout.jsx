// Every page: navigation on top, the page's sections, the footer at the end
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'

export default function PageLayout({ children, className }) {
  return (
    <>
      <Navbar />
      <main className={className}>{children}</main>
      <Footer />
    </>
  )
}
