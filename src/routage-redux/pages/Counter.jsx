import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, reset } from '../features/counter/counterSlice.js';

export default function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <section>
      <h2>Compteur Redux</h2>
      <p className="count">{count}</p>
      <div className="buttons">
        <button onClick={() => dispatch(increment())}>+ Incrémenter</button>
        <button onClick={() => dispatch(decrement())}>- Décrémenter</button>
        <button onClick={() => dispatch(reset())}>Réinitialiser</button>
      </div>
      <p><b>useSelector</b> lit la donnée dans le Store.</p>
      <p><b>useDispatch</b> envoie une Action au Reducer.</p>
    </section>
  );
}