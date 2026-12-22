import { NavLink, Outlet, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BugsPage from './pages/BugsPage';
import BugDetailsPage from './pages/BugDetailsPage';
import NewBugPage from './pages/NewBugPage';
import EditBugPage from './pages/EditBugPage';
import BoardPage from './pages/BoardPage';
import NotFoundPage from './pages/NotFoundPage';

const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

function Layout() {
  return (
    <>
      <header className="topbar">
        <strong className="brand">Bug Tracker</strong>
        <nav aria-label="Main">
          <NavLink to="/" end className={navClass}>Dashboard</NavLink>
          <NavLink to="/bugs" end className={navClass}>Bugs</NavLink>
          <NavLink to="/board" className={navClass}>Sprint board</NavLink>
          <NavLink to="/bugs/new" className={navClass}>Report bug</NavLink>
        </nav>
      </header>
      <main className="container"><Outlet /></main>
      <footer>CS-301L Lab 15 · REST APIs, React Routing, Agile and CI/CD</footer>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="bugs" element={<BugsPage />} />
        <Route path="bugs/new" element={<NewBugPage />} />
        <Route path="bugs/:id" element={<BugDetailsPage />} />
        <Route path="bugs/:id/edit" element={<EditBugPage />} />
        <Route path="board" element={<BoardPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
