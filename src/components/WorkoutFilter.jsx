const WorkoutFilter = ({ types, filterType, setFilterType }) => (
  <select value={filterType} onChange={e => setFilterType(e.target.value)}>
    <option value="">All</option>
    {types.map(t => <option key={t} value={t}>{t}</option>)}
  </select>
);
export default WorkoutFilter;
