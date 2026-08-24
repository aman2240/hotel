import { IconHotel, IconPlus, IconUsers } from './Icons'

export default function Header({ path }) {
  const isList = path === '/' || path.startsWith('/staff')
  const isCreate = path.startsWith('/create')

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#/" className="brand" aria-label="Hotel Staff Manager — home">
          <span className="brand__mark">
            <IconHotel size={20} />
          </span>
          <span className="brand__name">
            Hotel<span>Staff</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#/" className={`site-nav__link${isList ? ' is-active' : ''}`} aria-current={isList ? 'page' : undefined}>
            <IconUsers size={17} />
            <span>Directory</span>
          </a>
          <a href="#/create" className={`site-nav__link site-nav__link--cta${isCreate ? ' is-active' : ''}`} aria-current={isCreate ? 'page' : undefined}>
            <IconPlus size={16} />
            <span>Add staff</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
