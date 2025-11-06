import { useEffect, useState } from 'react';
import http from '../api/http';

export default function Education() {
  const [list, setList] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await http.get('/education');
        setList(Array.isArray(data) ? data : []);
      } catch (e) {
        setList([]);
      }
    })();
  }, []);

  return (
    <div style={{maxWidth: 700, margin: '2rem auto'}}>
      <h2>Education</h2>
      <ul>
        {list.map(e => (
          <li key={e._id}>
            <strong>{e.school}</strong> — {e.program} ({e.startDate} → {e.endDate})
          </li>
        ))}
      </ul>
    </div>
  );
}
