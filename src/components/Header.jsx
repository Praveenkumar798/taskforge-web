import { useTaskContext } from "../context/TaskContext";

function Header() {
  const { counts } = useTaskContext();

  return (
    <header className="header">
      <h1 className="header__title">TaskForge</h1>
      <p className="header__subtitle">Stay organized. Ship faster.</p>
      <div className="header__stats">
        <div className="header__stat">
          <span className="header__stat-value">{counts.all}</span>
          Total
        </div>
        <div className="header__stat">
          <span className="header__stat-value">{counts.active}</span>
          Active
        </div>
        <div className="header__stat">
          <span className="header__stat-value">{counts.completed}</span>
          Done
        </div>
      </div>
    </header>
  );
}

export default Header;
