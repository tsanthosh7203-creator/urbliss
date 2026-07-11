import styles from './Hero.module.css';

export default function Hero({ defaultValue }: { defaultValue?: string }) {
  return (
    <section className={styles.hero}>
      <div className={styles.bgElements}>
        <div className={styles.glow1}></div>
        <div className={styles.glow2}></div>
      </div>
      
      <div className="container animate-fade-in">
        <h1 className={styles.title}>
          Find Your <span className="text-gradient">Perfect</span> <br />
          Home Away from Home
        </h1>
        <p className={styles.subtitle}>
          Discover extraordinary homes with all the amenities you need for a comfortable stay. Curated for premium experiences.
        </p>

        <form action="/" method="GET" className={styles.searchBar}>
          <div className={styles.inputGroup}>
            <input 
              type="text" 
              name="search" 
              placeholder="Where are you going?" 
              className={styles.input} 
              defaultValue={defaultValue} 
            />
          </div>
          <button type="submit" className={`btn btn-primary ${styles.searchBtn}`}>
            Search
          </button>
        </form>
      </div>
    </section>
  );
}
