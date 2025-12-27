import Button from '../Button/Button'
import styles from './contact.module.css'

const contactForm = () => {
  return (
    <section className= {`${styles.container}`}>
        <div className={styles.contact_form}>
            <Button/>
        </div>
        <div className={styles.contact_img}></div>

        
    </section>
  )
}

export default contactForm