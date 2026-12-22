# Product Backlog

## US-1: Report a bug

As a tester, I want to report a bug with severity and sprint so that the bug is saved and can be assigned in the current sprint.

- Story points: 3
- Label: `feature`
- Acceptance criteria:
  - Given the Bug Tracker is running, when I use this feature, then the bug is saved and can be assigned in the current sprint.
  - Given invalid or missing data, when the API rejects it, then the UI shows a clear message.

## US-2: Filter the bug list

As a team member, I want to filter bugs by status, severity and title search so that I can find urgent work quickly.

- Story points: 2
- Label: `feature`
- Acceptance criteria:
  - Given the Bug Tracker is running, when I use this feature, then I can find urgent work quickly.
  - Given invalid or missing data, when the API rejects it, then the UI shows a clear message.

## US-3: Move bugs on the sprint board

As a scrum master, I want to move bugs between open, in-progress and resolved columns so that the board always matches the server.

- Story points: 5
- Label: `feature`
- Acceptance criteria:
  - Given the Bug Tracker is running, when I use this feature, then the board always matches the server.
  - Given invalid or missing data, when the API rejects it, then the UI shows a clear message.

## US-4: See validation errors beside fields

As a tester, I want to see server validation errors beside the wrong fields so that I can fix a rejected bug without guessing.

- Story points: 2
- Label: `bug`
- Acceptance criteria:
  - Given the Bug Tracker is running, when I use this feature, then I can fix a rejected bug without guessing.
  - Given invalid or missing data, when the API rejects it, then the UI shows a clear message.

## US-5: Trust the pipeline

As a developer, I want to have tests, lint and build run on every push and pull request so that broken code is caught before merge.

- Story points: 3
- Label: `docs`
- Acceptance criteria:
  - Given the Bug Tracker is running, when I use this feature, then broken code is caught before merge.
  - Given invalid or missing data, when the API rejects it, then the UI shows a clear message.

## US-6: Read the API contract

As a new developer, I want to read endpoint and curl documentation so that I can call the API without reading server code first.

- Story points: 1
- Label: `docs`
- Acceptance criteria:
  - Given the Bug Tracker is running, when I use this feature, then I can call the API without reading server code first.
  - Given invalid or missing data, when the API rejects it, then the UI shows a clear message.

## Sprint 1 plan

- Sprint goal: a working Bug Tracker where bugs can be reported, filtered, moved on the board and protected by CI.
- Length: 1 week.
- Capacity: 16 story points.
- Selected stories: US-1, US-2, US-3, US-4, US-5, US-6.
