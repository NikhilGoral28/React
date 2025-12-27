import styles from "./ContactHeader.module.css"

const ContactHeader = () => {
  
  return (
    <div className={`${styles.contact_section} container`}>
      <h1>CONTACT US</h1>
      <p>LET'S CONNECT : WE'RE HERE TO HELP AND ANSWER ANY QUESTION YOU MIGHT HAVE. WE LOOK FORWARD TO HEARING FROM YOU</p>
    </div>
  )
}

export default ContactHeader