export function createStore() {
  const now = () => new Date().toISOString();
  const seed = [
    ['Login button does nothing on Safari', 'Clicking Login shows no response in Safari 17.', 'critical', 'open', 'Ayesha', 1],
    ['Profile photo upload fails over 2 MB', 'Large images return a 500 error instead of a message.', 'high', 'in-progress', 'Bilal', 1],
    ['Search results ignore the severity filter', 'Filtering by severity still shows every bug.', 'medium', 'open', 'Sara', 1],
    ['Password reset email arrives twice', 'Users receive two reset emails for one request.', 'low', 'resolved', 'Ali', 1],
    ['Dashboard counts are one day behind', 'Resolved count updates only after midnight.', 'medium', 'in-progress', 'Mahnoor', 2],
    ['Export to CSV drops the assignee column', 'The downloaded file has no assignee values.', 'high', 'open', 'Usman', 2],
    ['Mobile menu overlaps the page heading', 'On small screens the menu covers the title.', 'low', 'resolved', 'Fatima', 2],
    ['Session expires while editing a long form', 'Saving after 10 minutes logs the user out.', 'critical', 'open', 'Hassan', 2],
  ];
  let bugs = seed.map(([title, description, severity, status, assignee, sprint], index) => ({
    id: String(index + 1),
    title,
    description,
    severity,
    status,
    assignee,
    sprint,
    createdAt: now(),
  }));
  let nextId = bugs.length + 1;

  return {
    list: () => bugs,
    get: (id) => bugs.find((bug) => bug.id === id),
    create(data) {
      const bug = {
        description: '',
        assignee: '',
        ...data,
        id: String(nextId++),
        createdAt: now(),
      };
      bugs.push(bug);
      return bug;
    },
    update(id, changes) {
      const bug = bugs.find((item) => item.id === id);
      if (!bug) return undefined;
      Object.assign(bug, changes);
      return bug;
    },
    remove(id) {
      const before = bugs.length;
      bugs = bugs.filter((bug) => bug.id !== id);
      return bugs.length < before;
    },
  };
}
