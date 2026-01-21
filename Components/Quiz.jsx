import { useEffect, useState } from 'react';
import { decode } from 'html-entities';
import { clsx } from 'clsx';

export default function Quiz() {
  const [uniqueSet, setUniqueSet] = useState([]);
  const [selectedAns, setSelectedAns] = useState({});
  const [shuffleList, setShuffleList] = useState([]);
  const [gameStat, setGameStat] = useState(false);
  const [live, setLive] = useState(false);

  function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }
  function toggleGame() {
    setGameStat(true);
  }
  function reset() {
    setUniqueSet([]);
    setSelectedAns({});
    setShuffleList([]);
    setGameStat(false);
    setLive(prev => !prev);
  }
  useEffect(() => {
    fetch(`https://opentdb.com/api.php?amount=5&type=multiple`)
      .then(res => res.json())
      .then(data => {
        setUniqueSet(data.results);
        const shuffleA = data.results.map(d => {
          const c_Ans = decode(d.correct_answer);
          return shuffle([...d.incorrect_answers.map(decode), c_Ans]);
        });
        setShuffleList(shuffleA);
      });
  }, [live]);

  function calculateScore(){
    return uniqueSet.reduce((score,d,ind)=>{
      const correct = decode(d.correct_answer)
      const userSelect=selectedAns[ind]
      return correct===userSelect?score+1:score
    },0)
  }

  function handleClk(serial, select) {
    if (!gameStat) {
      setSelectedAns(prev => ({
        ...prev,
        // [] this can take variable in object's property
        [serial]: select,
      }));
    }
  }

  const spreedQuestions = uniqueSet.map((d, ind) => {
    const c_Ans = decode(d.correct_answer);
    console.log(c_Ans);

    const listSet = shuffleList[ind]?.map((q, qind) => {
      const selected = selectedAns[ind] === q;
      const correct = q === c_Ans;
      const punchClk = clsx(
        selected && 'punch',
        gameStat && selected && correct && 'notSelectedCorrect',
        gameStat && !selected && correct && 'correct',
        gameStat && selected && !correct && 'incorrect'
      );
      return (
        <li key={qind}>
          <button
            disabled={gameStat}
            onClick={() => handleClk(ind, q)}
            className={punchClk}
          >
            {q}
            {gameStat && selected && correct && ' ✓'}
            {gameStat && selected && !correct && ' ✗'}
          </button>
        </li>
      );
    });
    return (
      <span key={ind}>
        <h3>{decode(d.question)}</h3>
        <ul>{listSet}</ul>
        <div className="separator"></div>
      </span>
    );
  });

  return (
    <>
      <section className="quiz_page">
        {spreedQuestions}
        {gameStat ? (
          <section className="final_Voice">
            <h2>You scored {calculateScore()}/5 correct answers</h2>
            <button className="roll" onClick={reset}>
              Play Again
            </button>
          </section>
        ) : (
          <button className="roll" onClick={toggleGame}>
            Check answers
          </button>
        )}
      </section>
    </>
  );
}
