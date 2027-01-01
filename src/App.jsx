
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [subjects, setSubjects] = useState(() => {
  const savedSubjects = localStorage.getItem("studymate-subjects");

  return savedSubjects
    ? JSON.parse(savedSubjects)
    : [
        {
          id: 1,
          name: "Computer Networks",
          topics: [
            { id: 1, name: "OSI Model", completed: false },
            { id: 2, name: "TCP/IP Model", completed: false },
            { id: 3, name: "Network Security", completed: false },
          ],
        },
        {
          id: 2,
          name: "Cloud Computing",
          topics: [
            { id: 4, name: "Cloud Architecture", completed: false },
            { id: 5, name: "Service Models", completed: false },
          ],
        },
      ];
});

 useEffect(() => {
  localStorage.setItem(
    "studymate-subjects",
    JSON.stringify(subjects)
  );
}, [subjects]);
const [newSubject, setNewSubject] = useState("");
const [newTopic, setNewTopic] = useState({});

  const totalTopics = subjects.reduce(
    (sum, subject) => sum + subject.topics.length,
    0
  );

  const completedTopics = subjects.reduce(
    (sum, subject) =>
      sum + subject.topics.filter((topic) => topic.completed).length,
    0
  );

  const progress =
    totalTopics === 0
      ? 0
      : Math.round((completedTopics / totalTopics) * 100);

  function toggleTopic(subjectId, topicId) {
    setSubjects((previous) =>
      previous.map((subject) =>
        subject.id === subjectId
          ? {
              ...subject,
              topics: subject.topics.map((topic) =>
                topic.id === topicId
                  ? { ...topic, completed: !topic.completed }
                  : topic
              ),
            }
          : subject
      )
    );
  }

  function addSubject() {
    if (!newSubject.trim()) return;

    setSubjects([
      ...subjects,
      {
        id: Date.now(),
        name: newSubject,
        topics: [],
      },
    ]);
    setNewSubject("");
  }
  const deleteSubject = (subjectId) => {
  const updatedSubjects = subjects.filter(
    (subject) => subject.id !== subjectId
  );

  setSubjects(updatedSubjects);
};

  function addTopic(subjectId) {
    const name = newTopic[subjectId]?.trim();
    if (!name) return;

    setSubjects((previous) =>
      previous.map((subject) =>
        subject.id === subjectId
          ? {
              ...subject,
              topics: [
                ...subject.topics,
                { id: Date.now(), name, completed: false },
              ],
            }
          : subject
      )
    );

    setNewTopic((previous) => ({ ...previous, [subjectId]: "" }));
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>📚 StudyMate AI</h2>
        <p className="tagline">Your smart study companion</p>

        <nav>
          <a className="active" href="#dashboard">Dashboard</a>
          <a href="#subjects">My Subjects</a>
          <a href="#planner">Study Planner</a>
        </nav>

        <div className="sidebar-bottom">
          <p>Learn • Plan • Achieve</p>
        </div>
      </aside>

      <main className="main-content">
        <header>
          <div>
            <p className="welcome">WELCOME BACK 👋</p>
            <h1>My Study Dashboard</h1>
            <p>Organise your learning and achieve your goals.</p>
          </div>
          <div className="profile">👩‍🎓 Student</div>
        </header>

        <section className="stats" id="dashboard">
          <div className="stat-card">
            <span>📖</span>
            <p>Total Topics</p>
            <h2>{totalTopics}</h2>
          </div>

          <div className="stat-card">
            <span>✅</span>
            <p>Completed</p>
            <h2>{completedTopics}</h2>
          </div>

          <div className="stat-card">
            <span>⏳</span>
            <p>Remaining</p>
            <h2>{totalTopics - completedTopics}</h2>
          </div>

          <div className="stat-card">
            <span>📈</span>
            <p>Overall Progress</p>
            <h2>{progress}%</h2>
          </div>
        </section>

        <section className="progress-section">
          <h2>Overall Study Progress</h2>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p>{completedTopics} of {totalTopics} topics completed</p>
        </section>

        <section id="subjects" className="subjects-section">
          <div className="section-heading">
            <div>
              <h2>My Subjects</h2>
              <p>Manage your subjects and learning topics.</p>
            </div>
          </div>

          <div className="add-subject">
            <input
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              placeholder="Enter a new subject"
            />
            <button onClick={addSubject}>+ Add Subject</button>
          </div>

          <div className="subject-grid">
            {subjects.map((subject) => {
              const done = subject.topics.filter(
                (topic) => topic.completed
              ).length;

              return (
                <div className="subject-card" key={subject.id}>
                  <h3>📘 {subject.name}</h3>
                  <button
  className="delete-btn"
  onClick={() => deleteSubject(subject.id)}
>
  Delete Subject
</button>
                  <p>
                    {done} / {subject.topics.length} topics completed
                  </p>

                  {subject.topics.map((topic) => (
                    <label className="topic" key={topic.id}>
                      <input
                        type="checkbox"
                        checked={topic.completed}
                        onChange={() =>
                          toggleTopic(subject.id, topic.id)
                        }
                      />
                      <span className={topic.completed ? "done" : ""}>
                        {topic.name}
                      </span>
                    </label>
                  ))}

                  <div className="add-topic">
                    <input
                      value={newTopic[subject.id] || ""}
                      onChange={(e) =>
                        setNewTopic((previous) => ({
                          ...previous,
                          [subject.id]: e.target.value,
                        }))
                      }
                      placeholder="Add a topic"
                    />
                    <button onClick={() => addTopic(subject.id)}>
                      Add
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="planner" className="planner">
          <h2>📅 Study Planner</h2>
          <p>
            Your remaining topics are automatically updated when you
            mark a topic as completed.
          </p>

          <h3>Topics to Study Next</h3>

          {subjects.flatMap((subject) =>
            subject.topics
              .filter((topic) => !topic.completed)
              .map((topic) => (
                <div className="next-topic" key={topic.id}>
                  <span>{topic.name}</span>
                  <small>{subject.name}</small>
                </div>
              ))
          )}

          {completedTopics === totalTopics && (
            <p className="success">
              🎉 Congratulations! All topics completed.
            </p>
          )}
        </section>

        <footer>StudyMate AI © 2027 | Learn at your own pace.</footer>
      </main>
    </div>
  );
}

export default App;
