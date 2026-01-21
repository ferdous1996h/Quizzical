export default function Home(props){
  return (
    <>
      <section className="home_intro">
        <h1>Quizzical</h1>
        <p>Some description if needed</p>
        <button onClick={props.toggle}>Start quiz</button>
      </section>
    </>
  );
}