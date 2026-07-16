import { useState, useEffect } from "react";
import NoteCard from "./components/NoteCard";
import NoteForm from "./components/NoteForm";
import NoteDetail from "./components/NoteDetail";
import TopicFilter from "./components/TopicFilter";
import type { Note } from "./types/note";

const initialNotes: Note[] = [
  {
    id: 1,
    topic: "개발",
    title: "React Component란?",
    summary: "React에서 Component는 UI를 재사용 가능한 조각으로 나눈 것이다.",
    content:
      "Component는 React 앱을 구성하는 기본 단위다. 화면의 일부를 독립적인 함수로 나누어 재사용할 수 있다.",
  },
  {
    id: 2,
    topic: "수학",
    title: "함수란 무엇인가?",
    summary: "함수는 하나의 입력에 대해 하나의 출력을 대응시키는 규칙이다.",
    content:
      "함수는 입력값을 받아 정해진 규칙에 따라 출력값을 만든다. 예를 들어 f(x) = x + 1은 입력값에 1을 더하는 함수다.",
  },
  {
    id: 3,
    topic: "철학",
    title: "소크라테스의 산파술",
    summary: "질문을 통해 상대가 스스로 무지를 깨닫고 진리에 접근하게 하는 방법이다.",
    content:
      "산파술은 직접 답을 주는 방식이 아니라 질문을 통해 상대가 스스로 생각하도록 돕는 대화법이다.",
  },
];


function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const savedNotes = localStorage.getItem("knowledge-notes");

    if (savedNotes === null) {
      return initialNotes;
    }
    return JSON.parse(savedNotes);
  });

  useEffect(() => {
    localStorage.setItem("knowledge-notes", JSON.stringify(notes));
  }, [notes]);

  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("전체");
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);

  const topics = ["전체", "개발", "수학", "철학", "기타"];
  const filteredNotes = selectedTopic === "전체" ? notes : notes.filter((note) => note.topic === selectedTopic);

  const handleSaveNote = () => {
    if (!title.trim()) {
      setErrorMessage("제목을 입력해 주세요.");
      return;
    }

    if (!content.trim()) {
      setErrorMessage("내용을 입력해 주세요.");
      return;
    }

    if (editingNoteId !== null) {
      const nextNotes = notes.map((note) => note.id === editingNoteId ? { ...note, topic: !topic.trim() ? "기타" : topic, title, summary, content, } : note);

      setNotes(nextNotes);

      const editedNote = nextNotes.find((note) => note.id === editingNoteId);
      setSelectedNote(editedNote ?? null);
      setEditingNoteId(null);
    } else {
      const newNote: Note = {
        id: Date.now(),
        topic: !topic.trim() ? "기타" : topic,
        title,
        summary,
        content,
      };

      setNotes([newNote, ...notes]);
      setSelectedNote(newNote);
    }

    setTitle("");
    setTopic("");
    setSummary("");
    setContent("");
    setErrorMessage("");
  };

  const handleDeleteNote = (noteId: number) => {
    const nextNotes = notes.filter((note) => note.id !== noteId);

    setNotes(nextNotes);

    if (selectedNote?.id === noteId) {
      setSelectedNote(null);
    }
  };

  const handleStartEditNote = (note: Note) => {
    setEditingNoteId(note.id);
    setTitle(note.title);
    setTopic(note.topic);
    setSummary(note.summary);
    setContent(note.content);
    setErrorMessage("");
  }

  return (
    <main>
      <h1>Knowledge Notes</h1>
      <p>내가 공부한 지식을 정리하고 공유하는 공간</p>

      <NoteForm
        title={title}
        topic={topic}
        summary={summary}
        content={content}
        errorMessage={errorMessage}
        isEditing={editingNoteId !== null}
        onTitleChange={setTitle}
        onTopicChange={setTopic}
        onSummaryChange={setSummary}
        onContentChange={setContent}
        onSubmit={handleSaveNote}
      />

      <TopicFilter
        topics={topics}
        selectedTopic={selectedTopic}
        onSelectTopic={setSelectedTopic}
      />

      {
        filteredNotes.map((note) => (
          <NoteCard
            key={note.id}
            topic={note.topic}
            title={note.title}
            summary={note.summary}
            onReadMore={() => {
              setSelectedNote(note);
            }}
            onDelete={() => {
              handleDeleteNote(note.id);
            }}
            onEdit={() => {
              handleStartEditNote(note);
            }}
          />
        ))
      }
      {
        selectedNote !== null && (
          <NoteDetail
            topic={selectedNote.topic}
            title={selectedNote.title}
            content={selectedNote.content}
            onClose={() => setSelectedNote(null)}
          />
        )
      }
    </main >
  );
}

export default App;