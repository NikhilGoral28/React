import styles from './Navigation.module.css'

const Navigation = () => {
  console.log(styles);

  return (
   <nav className={`${styles.navigation} container`}>
    <div className="logo">
        <img src="/images/logo.png" alt="nav_logo" width="40" />
    </div>
    <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
        <li>Blog</li>
        <li>Careers</li>
    </ul>
   </nav>
  )
}

export default Navigation