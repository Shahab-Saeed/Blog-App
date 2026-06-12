import React from 'react'
import styles from "./Featured.module.css"
import Image from 'next/image'

const Featured = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        <b className={styles.bold}>Hey, SS Bloggers Here!</b> Discover my stories and creative ideas
      </h1>
      <div className={styles.post}>
        <div className={styles.imageContainer}>
          <Image src="/p1.jpeg" alt='' fill className={styles.image}/>
        </div>
        <div className={styles.textContainer}>
          <h1 className={styles.postTitle}>Lorem ipsum dolor sit amet consectetur adipisicing elit.</h1>
          <p className={styles.postDesc}>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repellendus doloribus accusamus quas velit, obcaecati nam blanditiis, explicabo quis commodi numquam ea fuga! Inventore soluta rem iusto, sit quas nesciunt porro nisi voluptate!
          </p>
          <button className={styles.button}>Read More</button>
        </div>

      </div>
    </div>
  )
}

export default Featured
